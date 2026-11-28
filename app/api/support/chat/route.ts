import { NextResponse } from "next/server"
import type { SupportMessage } from "@/lib/types"

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const message: string = String(body?.message || "").trim()
    const type: "platform" | "vendor" = body?.type === "vendor" ? "vendor" : "platform"
    const vendorName: string = body?.vendorName || "Seller Support"

    const lower = message.toLowerCase()
    let replyText = ""

    const orderMatch = message.match(/EM-\d{4,10}/i)

    if (orderMatch) {
      const ref = orderMatch[0].toUpperCase()
      replyText = `I found order ${ref}. Your multi-vendor shipment is confirmed and currently being prepared for dispatch. You can view per-vendor tracking numbers anytime on your My Orders page. Would you like me to escalate a delivery note to the vendor?`
    } else if (type === "vendor") {
      if (lower.includes("stock") || lower.includes("available") || lower.includes("size") || lower.includes("color")) {
        replyText = `Thanks for messaging ${vendorName}! All variants shown as selectable on the product page are currently in stock and ready to ship from our fulfillment center within 24 hours.`
      } else if (lower.includes("warranty") || lower.includes("return")) {
        replyText = `Every order from ${vendorName} is covered by E-Mart Buyer Protection plus our 30-day hassle-free return policy. Just share your order ID if you need a return label.`
      } else if (lower.includes("discount") || lower.includes("coupon") || lower.includes("bulk")) {
        replyText = `You can use code WELCOME10 at checkout for 10% off your order! For bulk or wholesale inquiries with ${vendorName}, let us know the quantity and we'll prepare a custom quote.`
      } else {
        replyText = `Thank you for contacting ${vendorName}! Our store specialist has received your message and typically replies within 15–30 minutes. Feel free to share a product name or order ID (e.g., EM-123456) so we can help faster.`
      }
    } else {
      if (lower.includes("track") || lower.includes("order") || lower.includes("shipping") || lower.includes("delivery")) {
        replyText =
          "To track your order, please share your Order ID (for example, EM-482910) or visit the My Orders page. Standard shipping takes 3–5 business days (free on orders over $99), and Express takes 1–2 business days."
      } else if (lower.includes("return") || lower.includes("refund") || lower.includes("cancel")) {
        replyText =
          "Every purchase on E-Mart is protected by our 30-Day Buyer Protection Guarantee. If an item arrives damaged, isn't as described, or you simply change your mind, you can request a full refund or free return from My Orders."
      } else if (lower.includes("payment") || lower.includes("card") || lower.includes("pix") || lower.includes("cod")) {
        replyText =
          "We accept all major credit/debit cards (256-bit SSL encrypted), Instant Pay (5% discount), Bank Transfer, and Cash on Delivery on eligible orders. Your payment is held safely under Buyer Protection until your order ships."
      } else if (lower.includes("vendor") || lower.includes("seller") || lower.includes("sell")) {
        replyText =
          "E-Mart is a curated multi-vendor marketplace where every seller is verified for authenticity, fast shipping, and responsive support. You can chat directly with any vendor from their store or product page!"
      } else if (lower.includes("coupon") || lower.includes("promo") || lower.includes("discount")) {
        replyText =
          "Good news! Use promo code WELCOME10 for 10% off your order, or SAVE20 for $20 off orders over $150 at checkout."
      } else if (lower.includes("agent") || lower.includes("human") || lower.includes("person") || lower.includes("help")) {
        const ticketId = `SUP-${Math.floor(10000 + Math.random() * 90000)}`
        replyText = `I've connected your conversation to our live Customer Trust Desk (Ticket #${ticketId}). A specialist is reviewing your chat right now — typical wait time is under 2 minutes. Please include any relevant details or your email.`
      } else {
        replyText =
          "Thanks for reaching out to E-Mart 24/7 Support! I can help you track an order, start a return, answer payment questions, or connect you with a verified vendor. What can I assist you with today?"
      }
    }

    const responseMessage: SupportMessage = {
      id: `msg-${Date.now()}`,
      sender: type === "vendor" ? "vendor" : "agent",
      senderName: type === "vendor" ? vendorName : "E-Mart Trust Desk",
      text: replyText,
      timestamp: new Date().toISOString(),
      orderRef: orderMatch?.[0]?.toUpperCase(),
    }

    return NextResponse.json(responseMessage)
  } catch {
    return NextResponse.json({ error: "Unable to process support chat message" }, { status: 400 })
  }
}
