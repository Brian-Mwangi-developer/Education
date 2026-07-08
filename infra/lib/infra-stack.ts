import * as cdk from 'aws-cdk-lib';
import { Construct } from 'constructs';
import * as amplify from '@aws-cdk/aws-amplify-alpha';
import * as codebuild from 'aws-cdk-lib/aws-codebuild';
import * as secretsmanager from 'aws-cdk-lib/aws-secretsmanager';
import * as iam from 'aws-cdk-lib/aws-iam';

// ─── Secret names (single source of truth — never retype as inline literals) ───
const SECRET_NAMES = {
  clerkSecretKey:               'melduo/cmrbd4n5/CLERK_SECRET_KEY',
  databaseUrl:                  'melduo/cmrbd4n5/DATABASE_URL',
  muxTokenId:                   'melduo/cmrbd4n5/MUX_TOKEN_ID',
  muxTokenSecret:               'melduo/cmrbd4n5/MUX_TOKEN_SECRET',
  nextPublicAppUrl:             'melduo/cmrbd4n5/NEXT_PUBLIC_APP_URL',
  nextPublicClerkPublishableKey: 'melduo/cmrbd4n5/NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY',
  stripeApiKey:                 'melduo/cmrbd4n5/STRIPE_API_KEY',
  stripeWebhookSecret:          'melduo/cmrbd4n5/STRIPE_WEBHOOK_SECRET',
  uploadthingSecret:            'melduo/cmrbd4n5/UPLOADTHING_SECRET',
} as const;

export class MelduoAppStack extends cdk.Stack {
  constructor(scope: Construct, id: string, props?: cdk.StackProps) {
    super(scope, id, props);

    // ─── Import secrets from Secrets Manager ───────────────────────────────────
    const clerkSecretKey = secretsmanager.Secret.fromSecretNameV2(
      this, 'ClerkSecretKey', SECRET_NAMES.clerkSecretKey);
    const databaseUrl = secretsmanager.Secret.fromSecretNameV2(
      this, 'DatabaseUrl', SECRET_NAMES.databaseUrl);
    const muxTokenId = secretsmanager.Secret.fromSecretNameV2(
      this, 'MuxTokenId', SECRET_NAMES.muxTokenId);
    const muxTokenSecret = secretsmanager.Secret.fromSecretNameV2(
      this, 'MuxTokenSecret', SECRET_NAMES.muxTokenSecret);
    const nextPublicAppUrl = secretsmanager.Secret.fromSecretNameV2(
      this, 'NextPublicAppUrl', SECRET_NAMES.nextPublicAppUrl);
    const nextPublicClerkPublishableKey = secretsmanager.Secret.fromSecretNameV2(
      this, 'NextPublicClerkPublishableKey', SECRET_NAMES.nextPublicClerkPublishableKey);
    const stripeApiKey = secretsmanager.Secret.fromSecretNameV2(
      this, 'StripeApiKey', SECRET_NAMES.stripeApiKey);
    const stripeWebhookSecret = secretsmanager.Secret.fromSecretNameV2(
      this, 'StripeWebhookSecret', SECRET_NAMES.stripeWebhookSecret);
    const uploadthingSecret = secretsmanager.Secret.fromSecretNameV2(
      this, 'UploadthingSecret', SECRET_NAMES.uploadthingSecret);

    const allSecrets = [
      clerkSecretKey,
      databaseUrl,
      muxTokenId,
      muxTokenSecret,
      nextPublicAppUrl,
      nextPublicClerkPublishableKey,
      stripeApiKey,
      stripeWebhookSecret,
      uploadthingSecret,
    ];

    // ─── Amplify service role ───────────────────────────────────────────────────
    const amplifyRole = new iam.Role(this, 'AmplifyServiceRole', {
      assumedBy: new iam.ServicePrincipal('amplify.amazonaws.com'),
      description: 'Service role for Amplify to read secrets during build',
    });

    // Grant the Amplify build role permission to read each secret by ARN
    amplifyRole.addToPolicy(new iam.PolicyStatement({
      effect: iam.Effect.ALLOW,
      actions: ['secretsmanager:GetSecretValue'],
      resources: allSecrets.map(s => s.secretArn),
    }));

    // ─── Amplify build spec ────────────────────────────────────────────────────
    const buildSpec = codebuild.BuildSpec.fromObjectToYaml({
      version: 1,
      frontend: {
        phases: {
          preBuild: {
            commands: [
              // Fetch each secret and export as env var
              `export CLERK_SECRET_KEY=$(aws secretsmanager get-secret-value --secret-id ${SECRET_NAMES.clerkSecretKey} --query SecretString --output text)`,
              `export DATABASE_URL=$(aws secretsmanager get-secret-value --secret-id ${SECRET_NAMES.databaseUrl} --query SecretString --output text)`,
              `export MUX_TOKEN_ID=$(aws secretsmanager get-secret-value --secret-id ${SECRET_NAMES.muxTokenId} --query SecretString --output text)`,
              `export MUX_TOKEN_SECRET=$(aws secretsmanager get-secret-value --secret-id ${SECRET_NAMES.muxTokenSecret} --query SecretString --output text)`,
              `export NEXT_PUBLIC_APP_URL=$(aws secretsmanager get-secret-value --secret-id ${SECRET_NAMES.nextPublicAppUrl} --query SecretString --output text)`,
              `export NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=$(aws secretsmanager get-secret-value --secret-id ${SECRET_NAMES.nextPublicClerkPublishableKey} --query SecretString --output text)`,
              `export STRIPE_API_KEY=$(aws secretsmanager get-secret-value --secret-id ${SECRET_NAMES.stripeApiKey} --query SecretString --output text)`,
              `export STRIPE_WEBHOOK_SECRET=$(aws secretsmanager get-secret-value --secret-id ${SECRET_NAMES.stripeWebhookSecret} --query SecretString --output text)`,
              `export UPLOADTHING_SECRET=$(aws secretsmanager get-secret-value --secret-id ${SECRET_NAMES.uploadthingSecret} --query SecretString --output text)`,
              'npm ci',
              'npx prisma generate',
            ],
          },
          build: {
            commands: ['npm run build'],
          },
        },
        artifacts: {
          baseDirectory: '.next',
          files: ['**/*'],
        },
        cache: {
          paths: ['node_modules/**/*', '.next/cache/**/*'],
        },
      },
    });

    // ─── Amplify App ───────────────────────────────────────────────────────────
    const amplifyApp = new amplify.App(this, 'AmplifyApp', {
      appName: 'melduo-app-cmrbd4n5',
      sourceCodeProvider: new amplify.GitHubSourceCodeProvider({
        owner: 'Brian-Mwangi-developer',
        repository: 'Education',
        oauthToken: cdk.SecretValue.ssmSecure('/amplify/github-token'),
      }),
      role: amplifyRole,
      buildSpec,
      platform: amplify.Platform.WEB_COMPUTE,
    });

    // ─── Branch ────────────────────────────────────────────────────────────────
    const mainBranch = amplifyApp.addBranch('main', {
      autoBuild: true,
      branchName: 'main',
      stage: 'PRODUCTION',
    });

    // ─── Stack outputs ─────────────────────────────────────────────────────────
    new cdk.CfnOutput(this, 'AppUrl', {
      value: `https://main.${amplifyApp.defaultDomain}`,
      description: 'Amplify app URL (main branch)',
    });

    new cdk.CfnOutput(this, 'AmplifyAppId', {
      value: amplifyApp.appId,
      description: 'Amplify App ID',
    });

    new cdk.CfnOutput(this, 'AmplifyBranchName', {
      value: mainBranch.branchName,
      description: 'Amplify branch name',
    });
  }
}
