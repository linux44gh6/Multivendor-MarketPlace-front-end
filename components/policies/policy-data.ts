export interface PolicyClause {
  heading: string
  body: string
  bullets?: string[]
}

export interface PolicySection {
  id: string
  title: string
  shortTitle: string
  badge: string
  summary: string
  lastUpdated: string
  clauses: PolicyClause[]
}

export const MARKETPLACE_POLICIES: PolicySection[] = [
  {
    id: "terms",
    title: "Terms & Conditions",
    shortTitle: "Terms & Conditions",
    badge: "Platform Agreement",
    summary:
      "Rules governing your use of the Multi-Vendor Marketplace and Single-Vendor Storefronts operated by Bsellium Ltd.",
    lastUpdated: "December 2026",
    clauses: [
      {
        heading: "1. Acceptance & Platform Role",
        body: "By accessing or placing an order on this platform operated by Bsellium Ltd., you agree to these Terms & Conditions. Bsellium Ltd. provides a multi-vendor digital marketplace connecting buyers with independently verified sellers and rural women handicraft collectives.",
      },
      {
        heading: "2. Account Eligibility & Responsibility",
        body: "You must provide accurate contact, phone, and shipping information when placing an order or registering an account.",
        bullets: [
          "You are responsible for safeguarding your account credentials.",
          "Providing fake addresses, unreachable phone numbers, or abusive conduct may lead to order cancellation or account suspension.",
          "Order confirmation is subject to product stock availability and verification.",
        ],
      },
      {
        heading: "3. Pricing, Coupons & Intellectual Property",
        body: "All product prices, discounts, and vendor-issued coupon codes are displayed clearly at checkout. All platform trademarks, UI designs, and branding belong to Bsellium Ltd.",
      },
    ],
  },
  {
    id: "privacy",
    title: "Privacy & Data Protection Policy",
    shortTitle: "Privacy Policy",
    badge: "Data Safety",
    summary:
      "How Bsellium Ltd. collects, uses, secures, and protects your personal information.",
    lastUpdated: "December 2026",
    clauses: [
      {
        heading: "1. Information We Collect",
        body: "We collect only the information needed to fulfill your orders, prevent fraud, and improve your shopping experience.",
        bullets: [
          "Contact & delivery details: Full name, email address, phone number, and shipping address.",
          "Order & payment metadata: Transaction references from SSLCommerz (we never store raw card numbers or PINs).",
          "Security & anti-fraud data: IP address, device browser agent, and historical delivery completion rate to protect sellers from fake COD orders.",
        ],
      },
      {
        heading: "2. How Your Data Is Shared",
        body: "Your shipping name, phone, and address are shared strictly with the specific verified vendor fulfilling your order and our delivery partner (e.g. Steadfast Courier) to deliver your parcel. We never sell your personal data to third-party advertisers.",
      },
      {
        heading: "3. Your Privacy Rights",
        body: "You may request access to, correction of, or deletion of your account data anytime by contacting support@emart-marketplace.com.",
      },
    ],
  },
  {
    id: "returns",
    title: "Return, Refund & Exchange Policy",
    shortTitle: "Return & Refund",
    badge: "Hassle-Free",
    summary:
      "Clear timelines and conditions for returning damaged, defective, or incorrect items and receiving fast refunds.",
    lastUpdated: "December 2026",
    clauses: [
      {
        heading: "1. Eligible Return Window",
        body: "Most products are eligible for return or exchange within 7 to 14 days of delivery (up to 30 days on eligible flagship electronics).",
        bullets: [
          "Item arrived damaged, broken, defective, or missing accessories.",
          "Wrong product, wrong size, or different color received compared to listing.",
          "Item must be unused with original tags, invoice, and packaging intact.",
        ],
      },
      {
        heading: "2. Non-Returnable Items",
        body: "For hygiene and customization reasons, opened skincare/cosmetics, perishable goods, and custom-made personalized handicrafts cannot be returned unless damaged or defective upon arrival.",
      },
      {
        heading: "3. Refund Processing Timeline",
        body: "Once the returned parcel passes quality inspection, refunds are issued within 5–7 business days via your original payment method (SSLCommerz Card/bKash/Nagad) or direct bKash/Bank transfer for Cash on Delivery orders.",
      },
    ],
  },
  {
    id: "buyer-protection",
    title: "Buyer Protection & Escrow Policy",
    shortTitle: "Buyer Protection",
    badge: "100% Protected",
    summary:
      "How Bsellium Ltd. safeguards every purchase from checkout until safe delivery.",
    lastUpdated: "December 2026",
    clauses: [
      {
        heading: "1. Verified Seller Guarantee",
        body: "Every vendor on our marketplace undergoes identity and store verification before they can list products. Counterfeit or misrepresented goods are strictly prohibited.",
      },
      {
        heading: "2. Escrow Fund Protection",
        body: "Online payments made through SSLCommerz are held securely by the platform and settled to sellers only after order dispatch and delivery verification.",
      },
      {
        heading: "3. Dispute Resolution",
        body: "If a seller does not resolve an issue within 48 hours via Direct Seller Chat, escalate the order to Bsellium Ltd. Platform Support (24/7 Support) for an impartial investigation and refund decision.",
      },
    ],
  },
  {
    id: "shipping",
    title: "Shipping & Delivery Policy",
    shortTitle: "Shipping & Delivery",
    badge: "64 Districts",
    summary:
      "Multi-vendor split shipments, courier tracking (Steadfast), and estimated delivery timelines across Bangladesh.",
    lastUpdated: "December 2026",
    clauses: [
      {
        heading: "1. Multi-Vendor Split Shipments",
        body: "When your cart contains items from multiple stores, each vendor packs and dispatches their items independently so you receive every product as fast as possible with its own tracking code.",
      },
      {
        heading: "2. Delivery Timelines",
        body: "We deliver nationwide across all 64 districts of Bangladesh via Steadfast Courier and verified logistics partners.",
        bullets: [
          "Inside Dhaka Metro: 1–3 business days (Express: 24–48 hours).",
          "Outside Dhaka / Nationwide 64 Districts: 3–5 business days.",
          "Handcrafted or made-to-order Gram Bangla items may require 1–2 extra dispatch days.",
        ],
      },
      {
        heading: "3. Delivery Verification",
        body: "Please inspect your parcel in front of the delivery rider whenever possible and keep your unboxing photo/video if reporting transit damage.",
      },
    ],
  },
  {
    id: "payment",
    title: "Payment & Security Policy",
    shortTitle: "Payment & Security",
    badge: "256-Bit SSL",
    summary:
      "Supported payment methods including SSLCommerz online payments and Cash on Delivery (COD).",
    lastUpdated: "December 2026",
    clauses: [
      {
        heading: "1. SSLCommerz Encrypted Online Payments",
        body: "All online transactions are processed over 256-bit SSL encryption via SSLCommerz, supporting Visa, Mastercard, Amex, bKash, Nagad, Rocket, Upay, and Internet Banking.",
      },
      {
        heading: "2. Cash on Delivery (COD)",
        body: "Customers can choose Cash on Delivery at checkout and click Confirm Order without any upfront payment. Payment is collected in cash upon doorstep delivery.",
      },
      {
        heading: "3. Failed or Cancelled Payment Protection",
        body: "If an online payment fails or is cancelled mid-checkout, reserved product stock is automatically restored and no order is charged. If funds were debited by your bank, they are auto-reversed within 3–7 working days.",
      },
    ],
  },
  {
    id: "seller",
    title: "Vendor & Gram Bangla Artisan Seller Policy",
    shortTitle: "Vendor & Artisan Policy",
    badge: "For Sellers",
    summary:
      "Onboarding, commission rates, rural women handicraft empowerment terms, and payout rules for sellers.",
    lastUpdated: "December 2026",
    clauses: [
      {
        heading: "1. Vendor Verification & Store Standards",
        body: "All merchants applying via Open a Shop must submit valid owner contact, NID/Trade License (where applicable), and payout details. Stores go live upon Super Admin approval.",
      },
      {
        heading: "2. Transparent Commission & Gram Bangla Women Artisan Support",
        body: "Bsellium Ltd. charges a transparent platform commission only on completed deliveries.",
        bullets: [
          "Standard Multi-Vendor Commission: 10% on completed orders.",
          "Gram Bangla Rural Women Handicraft Collective Rate: Reduced 5% artisan empowerment commission.",
          "Payouts are settled via Bank Transfer, bKash, or Nagad on the scheduled settlement cycle.",
        ],
      },
      {
        heading: "3. Prohibited Products & SLA",
        body: "Sellers must ship confirmed orders within 48 hours, maintain accurate stock counts, and never list illegal, counterfeit, hazardous, or copyright-infringing items.",
      },
    ],
  },
  {
    id: "anti-fraud",
    title: "Anti-Fraud & Fair Usage Policy",
    shortTitle: "Anti-Fraud Policy",
    badge: "Trust & Safety",
    summary:
      "How our automated IP & Delivery Ratio Fraud Guard protects honest buyers and sellers.",
    lastUpdated: "December 2026",
    clauses: [
      {
        heading: "1. Fake Order Screening & Verification",
        body: "To protect small businesses and rural artisans from courier return losses, every order records customer IP address and checks vendor-wise historical delivery completion ratios.",
      },
      {
        heading: "2. Call Verification & Cancellation Rights",
        body: "Vendors may place a brief phone verification call before dispatching high-value or low-completion-ratio Cash on Delivery orders. Unreachable or confirmed-fake orders may be cancelled with stock automatically restored.",
      },
      {
        heading: "3. Coupon & Promotion Fair Usage",
        body: "Vendor-issued coupons apply strictly to that vendor's eligible products and are subject to minimum spend, expiry dates, and usage limits.",
      },
    ],
  },
]
