import Stripe from "stripe";
import { NextResponse } from "next/server";
import { client } from "@/lib/prisma";
import {headers} from "next/headers";
import { stripe } from "@/lib/stripe";

export async function POST(request:Request){
    const body = await request.text();
    const signature = headers().get("Stripe-Signature") as string;
    let event:Stripe.Event;
    try{
        event = stripe.webhooks.constructEvent(
            body,
            signature,
            process.env.STRIPE_WEBHOOK_SECRET!
        )
    }catch(error:any){
        return new NextResponse(`WebHook Error: ${error.message}`, {status: 400})
    }
    const session = event.data.object as Stripe.Checkout.Session;
    const userId = session?.metadata?.userId;
    const courseId = session?.metadata?.courseId;
    if(event.type === "checkout.session.completed"){
        if(!userId || !courseId){
            return new NextResponse(`Webhook Error:Missing MetaData`, {status: 400})
        }
        await client.purchase.create({
            data:{
                courseId:courseId,
                userId:userId
            }
        });
    }else{
        return new NextResponse(`Webhook Error: Unhandled Event type ${event.type}`, {status: 200})
    }
    return new NextResponse(null, {status: 200})
}