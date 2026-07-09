import * as cdk from "aws-cdk-lib";
import { Construct } from "constructs";
import * as ec2 from "aws-cdk-lib/aws-ec2";
import * as ecr from "aws-cdk-lib/aws-ecr";
import * as ecs from "aws-cdk-lib/aws-ecs";
import * as ecs_patterns from "aws-cdk-lib/aws-ecs-patterns";
import * as iam from "aws-cdk-lib/aws-iam";
import * as logs from "aws-cdk-lib/aws-logs";
import * as ssm from "aws-cdk-lib/aws-ssm";
import * as path from "path";

// ---------------------------------------------------------------------------
// Secret names stored in SSM Parameter Store (SecureString).
// The GitHub Actions workflow writes these from the bundled repo secret at
// deploy time. The ECS task reads them at container startup via env injection.
// ---------------------------------------------------------------------------
const SSM_PARAM_NAMES = {
  clerkSecretKey: "/melduo-app-cmrbd4n5/CLERK_SECRET_KEY",
  databaseUrl: "/melduo-app-cmrbd4n5/DATABASE_URL",
  muxTokenId: "/melduo-app-cmrbd4n5/MUX_TOKEN_ID",
  muxTokenSecret: "/melduo-app-cmrbd4n5/MUX_TOKEN_SECRET",
  nextPublicAppUrl: "/melduo-app-cmrbd4n5/NEXT_PUBLIC_APP_URL",
  nextPublicClerkPublishableKey:
    "/melduo-app-cmrbd4n5/NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY",
  stripeApiKey: "/melduo-app-cmrbd4n5/STRIPE_API_KEY",
  stripeWebhookSecret: "/melduo-app-cmrbd4n5/STRIPE_WEBHOOK_SECRET",
  uploadthingSecret: "/melduo-app-cmrbd4n5/UPLOADTHING_SECRET",
};

export class InfraStack extends cdk.Stack {
  constructor(scope: Construct, id: string, props?: cdk.StackProps) {
    super(scope, id, props);

    // -----------------------------------------------------------------------
    // VPC – two public + two private subnets
    // -----------------------------------------------------------------------
    const vpc = new ec2.Vpc(this, "Vpc", {
      maxAzs: 2,
      natGateways: 1,
    });

    // -----------------------------------------------------------------------
    // ECR Repository
    // -----------------------------------------------------------------------
    const repository = new ecr.Repository(this, "AppRepository", {
      repositoryName: "melduo-app-cmrbd4n5",
      removalPolicy: cdk.RemovalPolicy.RETAIN,
      lifecycleRules: [
        {
          maxImageCount: 10,
          description: "Keep last 10 images",
        },
      ],
    });

    // -----------------------------------------------------------------------
    // ECS Cluster
    // -----------------------------------------------------------------------
    const cluster = new ecs.Cluster(this, "Cluster", {
      vpc,
      clusterName: "melduo-app-cmrbd4n5",
    });

    // -----------------------------------------------------------------------
    // CloudWatch Log Group
    // -----------------------------------------------------------------------
    const logGroup = new logs.LogGroup(this, "AppLogGroup", {
      logGroupName: "/ecs/melduo-app-cmrbd4n5",
      retention: logs.RetentionDays.ONE_MONTH,
      removalPolicy: cdk.RemovalPolicy.DESTROY,
    });

    // -----------------------------------------------------------------------
    // Task execution role – reads SSM SecureString params
    // -----------------------------------------------------------------------
    const executionRole = new iam.Role(this, "TaskExecutionRole", {
      assumedBy: new iam.ServicePrincipal("ecs-tasks.amazonaws.com"),
      managedPolicies: [
        iam.ManagedPolicy.fromAwsManagedPolicyName(
          "service-role/AmazonECSTaskExecutionRolePolicy"
        ),
      ],
    });

    // Allow the execution role to read our SSM SecureString parameters
    executionRole.addToPolicy(
      new iam.PolicyStatement({
        actions: ["ssm:GetParameters", "ssm:GetParameter"],
        resources: Object.values(SSM_PARAM_NAMES).map(
          (name) =>
            `arn:aws:ssm:${this.region}:${this.account}:parameter${name}`
        ),
      })
    );

    // -----------------------------------------------------------------------
    // Task role – runtime permissions for the application
    // -----------------------------------------------------------------------
    const taskRole = new iam.Role(this, "TaskRole", {
      assumedBy: new iam.ServicePrincipal("ecs-tasks.amazonaws.com"),
    });

    // -----------------------------------------------------------------------
    // Fargate Task Definition
    // -----------------------------------------------------------------------
    const taskDefinition = new ecs.FargateTaskDefinition(this, "TaskDef", {
      memoryLimitMiB: 1024,
      cpu: 512,
      executionRole,
      taskRole,
    });

    // Reference each SSM SecureString parameter for env injection
    const ssmSecrets: { [key: string]: ecs.Secret } = {
      CLERK_SECRET_KEY: ecs.Secret.fromSsmParameter(
        ssm.StringParameter.fromSecureStringParameterAttributes(
          this,
          "ClerkSecretKey",
          { parameterName: SSM_PARAM_NAMES.clerkSecretKey }
        )
      ),
      DATABASE_URL: ecs.Secret.fromSsmParameter(
        ssm.StringParameter.fromSecureStringParameterAttributes(
          this,
          "DatabaseUrl",
          { parameterName: SSM_PARAM_NAMES.databaseUrl }
        )
      ),
      MUX_TOKEN_ID: ecs.Secret.fromSsmParameter(
        ssm.StringParameter.fromSecureStringParameterAttributes(
          this,
          "MuxTokenId",
          { parameterName: SSM_PARAM_NAMES.muxTokenId }
        )
      ),
      MUX_TOKEN_SECRET: ecs.Secret.fromSsmParameter(
        ssm.StringParameter.fromSecureStringParameterAttributes(
          this,
          "MuxTokenSecret",
          { parameterName: SSM_PARAM_NAMES.muxTokenSecret }
        )
      ),
      NEXT_PUBLIC_APP_URL: ecs.Secret.fromSsmParameter(
        ssm.StringParameter.fromSecureStringParameterAttributes(
          this,
          "NextPublicAppUrl",
          { parameterName: SSM_PARAM_NAMES.nextPublicAppUrl }
        )
      ),
      NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY: ecs.Secret.fromSsmParameter(
        ssm.StringParameter.fromSecureStringParameterAttributes(
          this,
          "NextPublicClerkPublishableKey",
          { parameterName: SSM_PARAM_NAMES.nextPublicClerkPublishableKey }
        )
      ),
      STRIPE_API_KEY: ecs.Secret.fromSsmParameter(
        ssm.StringParameter.fromSecureStringParameterAttributes(
          this,
          "StripeApiKey",
          { parameterName: SSM_PARAM_NAMES.stripeApiKey }
        )
      ),
      STRIPE_WEBHOOK_SECRET: ecs.Secret.fromSsmParameter(
        ssm.StringParameter.fromSecureStringParameterAttributes(
          this,
          "StripeWebhookSecret",
          { parameterName: SSM_PARAM_NAMES.stripeWebhookSecret }
        )
      ),
      UPLOADTHING_SECRET: ecs.Secret.fromSsmParameter(
        ssm.StringParameter.fromSecureStringParameterAttributes(
          this,
          "UploadthingSecret",
          { parameterName: SSM_PARAM_NAMES.uploadthingSecret }
        )
      ),
    };

    const container = taskDefinition.addContainer("AppContainer", {
      // Image is a placeholder; the workflow overwrites it on every deploy
      image: ecs.ContainerImage.fromRegistry(
        `${this.account}.dkr.ecr.${this.region}.amazonaws.com/melduo-app-cmrbd4n5:latest`
      ),
      secrets: ssmSecrets,
      environment: {
        NODE_ENV: "production",
        PORT: "3000",
      },
      logging: ecs.LogDrivers.awsLogs({
        streamPrefix: "app",
        logGroup,
      }),
      portMappings: [{ containerPort: 3000 }],
    });

    // -----------------------------------------------------------------------
    // ALB + Fargate service (HTTP only — user can add ACM cert later)
    // -----------------------------------------------------------------------
    const fargateService =
      new ecs_patterns.ApplicationLoadBalancedFargateService(
        this,
        "FargateService",
        {
          cluster,
          taskDefinition,
          desiredCount: 1,
          publicLoadBalancer: true,
          assignPublicIp: false,
          listenerPort: 80,
          healthCheckGracePeriod: cdk.Duration.seconds(120),
        }
      );

    // Health check path
    fargateService.targetGroup.configureHealthCheck({
      path: "/",
      healthyHttpCodes: "200-399",
      interval: cdk.Duration.seconds(30),
      timeout: cdk.Duration.seconds(10),
      healthyThresholdCount: 2,
      unhealthyThresholdCount: 5,
    });

    // Auto-scaling
    const scaling = fargateService.service.autoScaleTaskCount({
      minCapacity: 1,
      maxCapacity: 4,
    });
    scaling.scaleOnCpuUtilization("CpuScaling", {
      targetUtilizationPercent: 70,
      scaleInCooldown: cdk.Duration.seconds(60),
      scaleOutCooldown: cdk.Duration.seconds(60),
    });

    // -----------------------------------------------------------------------
    // Stack Output
    // -----------------------------------------------------------------------
    new cdk.CfnOutput(this, "AppUrl", {
      key: "AppUrl",
      value: `http://${fargateService.loadBalancer.loadBalancerDnsName}`,
      description: "Application Load Balancer URL",
    });

    new cdk.CfnOutput(this, "EcrRepositoryUri", {
      value: repository.repositoryUri,
      description: "ECR Repository URI",
    });
  }
}
