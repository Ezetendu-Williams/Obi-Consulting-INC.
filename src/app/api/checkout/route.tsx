import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    // TODO: integrate with Stripe server-side SDK using a secret key.
    // For now return a placeholder response structure that the client can handle.
    const { amount, currency, description, calendlyEventUri } = body || {};

    // Placeholder: return a fake URL so the flow is wired
    return NextResponse.json({ checkoutUrl: "/appointments?mockCheckout=1" });
  } catch (e) {
    return NextResponse.json({ error: "Unable to create checkout session" }, { status: 500 });
  }
}
