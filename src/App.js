import { useState } from "react";

const COLORS = {
  bg: "#0F0F13",
  surface: "#18181F",
  surfaceAlt: "#1E1E28",
  border: "#2A2A38",
  borderLight: "#353548",
  accent: "#C8A96E",
  accentLight: "#E4C99A",
  accentMuted: "#C8A96E22",
  text: "#F0EEE8",
  textMuted: "#8C8A9A",
  textDim: "#55546A",
  success: "#4CC98A",
  successBg: "#4CC98A18",
  danger: "#E25757",
};

const steps = ["Address", "Order Review", "Payment", "Confirmed"];

const ADDRESSES = [
  { id: 1, name: "Home", recipient: "Arjun Mehta", line1: "42, Saffron Heights", line2: "Vesu, Surat - 395007", phone: "+91 98765 43210", tag: "Default" },
  { id: 2, name: "Office", recipient: "Arjun Mehta", line1: "Brainybeam Info-Tech, 3rd Floor", line2: "Ring Road, Surat - 395002", phone: "+91 98765 43210", tag: "" },
];

const CART = [
  { id: 1, name: "Minimalist Leather Wallet", variant: "Tan / Slim", qty: 1, price: 2499, img: "👜" },
  { id: 2, name: "Wireless Earbuds Pro", variant: "Midnight Black", qty: 2, price: 3999, img: "🎧" },
  { id: 3, name: "Bamboo Desk Organiser", variant: "Natural", qty: 1, price: 1299, img: "🪵" },
];

const PAYMENT_METHODS = [
  { id: "card", label: "Credit / Debit Card", icon: "💳", desc: "Visa, Mastercard, RuPay" },
  { id: "upi", label: "UPI", icon: "⚡", desc: "GPay, PhonePe, Paytm, BHIM" },
  { id: "wallet", label: "Wallets", icon: "👛", desc: "Paytm, Amazon Pay, Mobikwik" },
  { id: "emi", label: "EMI / No Cost EMI", icon: "📅", desc: "Available on 3, 6, 12 months" },
  { id: "cod", label: "Cash on Delivery", icon: "📦", desc: "Pay when you receive" },
];

const subtotal = CART.reduce((s, i) => s + i.price * i.qty, 0);
const discount = 800;
const delivery = 0;
const total = subtotal - discount + delivery;

function fmt(n) {
  return "₹" + n.toLocaleString("en-IN");
}

function StepIndicator({ current }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 0, marginBottom: 40 }}>
      {steps.map((s, i) => (
        <div key={s} style={{ display: "flex", alignItems: "center", flex: i < steps.length - 1 ? 1 : "none" }}>
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 6 }}>
            <div style={{
              width: 32, height: 32, borderRadius: "50%",
              background: i < current ? COLORS.success : i === current ? COLORS.accent : COLORS.surfaceAlt,
              border: `2px solid ${i < current ? COLORS.success : i === current ? COLORS.accent : COLORS.border}`,
              display: "flex", alignItems: "center", justifyContent: "center",
              fontSize: 13, fontWeight: 600,
              color: i < current ? "#fff" : i === current ? "#0F0F13" : COLORS.textDim,
              transition: "all 0.3s ease",
            }}>
              {i < current ? "✓" : i + 1}
            </div>
            <span style={{
              fontSize: 11, fontWeight: i === current ? 600 : 400,
              color: i === current ? COLORS.accentLight : i < current ? COLORS.textMuted : COLORS.textDim,
              whiteSpace: "nowrap", letterSpacing: "0.04em", textTransform: "uppercase"
            }}>{s}</span>
          </div>
          {i < steps.length - 1 && (
            <div style={{
              flex: 1, height: 1.5, margin: "-18px 8px 0",
              background: i < current ? COLORS.success : COLORS.border,
              transition: "background 0.4s ease"
            }} />
          )}
        </div>
      ))}
    </div>
  );
}

function AddressStep({ selected, setSelected, next }) {
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ name: "", line1: "", line2: "", phone: "" });

  return (
    <div style={{ animation: "fadeIn 0.35s ease" }}>
      <h2 style={{ fontSize: 22, fontWeight: 700, color: COLORS.text, marginBottom: 6, fontFamily: "'Playfair Display', serif" }}>
        Delivery Address
      </h2>
      <p style={{ color: COLORS.textMuted, fontSize: 14, marginBottom: 28 }}>Select or add a shipping address</p>

      <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
        {ADDRESSES.map(addr => (
          <div key={addr.id} onClick={() => setSelected(addr.id)}
            style={{
              background: selected === addr.id ? COLORS.accentMuted : COLORS.surface,
              border: `1.5px solid ${selected === addr.id ? COLORS.accent : COLORS.border}`,
              borderRadius: 14, padding: "16px 20px", cursor: "pointer",
              transition: "all 0.2s ease", display: "flex", gap: 16, alignItems: "flex-start"
            }}>
            <div style={{
              width: 20, height: 20, borderRadius: "50%", marginTop: 2, flexShrink: 0,
              border: `2px solid ${selected === addr.id ? COLORS.accent : COLORS.textDim}`,
              background: selected === addr.id ? COLORS.accent : "transparent",
              display: "flex", alignItems: "center", justifyContent: "center"
            }}>
              {selected === addr.id && <div style={{ width: 8, height: 8, borderRadius: "50%", background: "#0F0F13" }} />}
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 4 }}>
                <span style={{ fontSize: 15, fontWeight: 600, color: COLORS.text }}>{addr.recipient}</span>
                <span style={{
                  fontSize: 10, padding: "2px 8px", borderRadius: 20, fontWeight: 600, letterSpacing: "0.06em",
                  background: addr.name === "Home" ? "#4CC98A20" : "#C8A96E20",
                  color: addr.name === "Home" ? COLORS.success : COLORS.accent,
                  textTransform: "uppercase"
                }}>{addr.name}</span>
                {addr.tag && <span style={{ fontSize: 10, padding: "2px 8px", borderRadius: 20, background: "#7C7CFF18", color: "#9B9BFF", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.06em" }}>Default</span>}
              </div>
              <p style={{ color: COLORS.textMuted, fontSize: 13.5, lineHeight: 1.6, margin: 0 }}>
                {addr.line1}<br />{addr.line2}
              </p>
              <p style={{ color: COLORS.textDim, fontSize: 12.5, marginTop: 6 }}>📞 {addr.phone}</p>
            </div>
          </div>
        ))}

        {!showForm ? (
          <button onClick={() => setShowForm(true)} style={{
            background: "transparent", border: `1.5px dashed ${COLORS.borderLight}`, borderRadius: 14,
            padding: "16px 20px", cursor: "pointer", color: COLORS.textMuted, fontSize: 14,
            display: "flex", alignItems: "center", gap: 10, transition: "all 0.2s"
          }}>
            <span style={{ fontSize: 20 }}>+</span> Add a new address
          </button>
        ) : (
          <div style={{ background: COLORS.surface, border: `1.5px solid ${COLORS.border}`, borderRadius: 14, padding: "20px" }}>
            <p style={{ color: COLORS.accentLight, fontWeight: 600, fontSize: 14, marginBottom: 16 }}>New Address</p>
            {[["Recipient Name", "name"], ["Street / Flat", "line1"], ["City, State, PIN", "line2"], ["Phone Number", "phone"]].map(([label, key]) => (
              <div key={key} style={{ marginBottom: 12 }}>
                <label style={{ fontSize: 11, color: COLORS.textDim, textTransform: "uppercase", letterSpacing: "0.08em", display: "block", marginBottom: 5 }}>{label}</label>
                <input value={form[key]} onChange={e => setForm(f => ({ ...f, [key]: e.target.value }))}
                  style={{
                    width: "100%", padding: "10px 14px", borderRadius: 8, border: `1px solid ${COLORS.border}`,
                    background: COLORS.bg, color: COLORS.text, fontSize: 14, outline: "none", boxSizing: "border-box"
                  }} />
              </div>
            ))}
            <button onClick={() => setShowForm(false)} style={{
              background: COLORS.accent, color: "#0F0F13", border: "none", borderRadius: 8, padding: "10px 20px",
              fontWeight: 700, fontSize: 13, cursor: "pointer"
            }}>Save Address</button>
          </div>
        )}
      </div>

      <button onClick={next} disabled={!selected} style={{
        marginTop: 28, width: "100%", padding: "16px", borderRadius: 12,
        background: selected ? COLORS.accent : COLORS.surfaceAlt,
        color: selected ? "#0F0F13" : COLORS.textDim,
        border: "none", fontWeight: 700, fontSize: 15, cursor: selected ? "pointer" : "not-allowed",
        letterSpacing: "0.04em", transition: "all 0.2s"
      }}>
        Deliver to This Address →
      </button>
    </div>
  );
}

function OrderReviewStep({ next, back }) {
  return (
    <div style={{ animation: "fadeIn 0.35s ease" }}>
      <h2 style={{ fontSize: 22, fontWeight: 700, color: COLORS.text, marginBottom: 6, fontFamily: "'Playfair Display', serif" }}>Order Review</h2>
      <p style={{ color: COLORS.textMuted, fontSize: 14, marginBottom: 28 }}>Review your items before payment</p>

      <div style={{ display: "flex", flexDirection: "column", gap: 10, marginBottom: 24 }}>
        {CART.map(item => (
          <div key={item.id} style={{ background: COLORS.surface, border: `1px solid ${COLORS.border}`, borderRadius: 12, padding: "14px 16px", display: "flex", gap: 14, alignItems: "center" }}>
            <div style={{ width: 52, height: 52, borderRadius: 10, background: COLORS.surfaceAlt, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 26 }}>{item.img}</div>
            <div style={{ flex: 1 }}>
              <p style={{ fontWeight: 600, fontSize: 14.5, color: COLORS.text, marginBottom: 2 }}>{item.name}</p>
              <p style={{ fontSize: 12, color: COLORS.textDim }}>{item.variant} · Qty: {item.qty}</p>
            </div>
            <p style={{ fontWeight: 700, color: COLORS.accentLight, fontSize: 15 }}>{fmt(item.price * item.qty)}</p>
          </div>
        ))}
      </div>

      <div style={{ background: COLORS.surface, border: `1px solid ${COLORS.border}`, borderRadius: 12, padding: "18px 20px", marginBottom: 24 }}>
        <p style={{ fontWeight: 600, color: COLORS.textMuted, fontSize: 12, textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: 14 }}>Price Details</p>
        {[["Subtotal", fmt(subtotal)], ["Discount", `- ${fmt(discount)}`], ["Delivery", "FREE"]].map(([k, v]) => (
          <div key={k} style={{ display: "flex", justifyContent: "space-between", marginBottom: 10 }}>
            <span style={{ color: COLORS.textMuted, fontSize: 14 }}>{k}</span>
            <span style={{ color: k === "Discount" ? COLORS.success : COLORS.text, fontSize: 14, fontWeight: k === "Discount" ? 600 : 400 }}>{v}</span>
          </div>
        ))}
        <div style={{ borderTop: `1px solid ${COLORS.border}`, marginTop: 12, paddingTop: 12, display: "flex", justifyContent: "space-between" }}>
          <span style={{ fontWeight: 700, fontSize: 16, color: COLORS.text }}>Total</span>
          <span style={{ fontWeight: 800, fontSize: 18, color: COLORS.accentLight }}>{fmt(total)}</span>
        </div>
      </div>

      <div style={{ display: "flex", gap: 10 }}>
        <button onClick={back} style={{ flex: 1, padding: "14px", borderRadius: 12, background: "transparent", border: `1.5px solid ${COLORS.border}`, color: COLORS.textMuted, fontWeight: 600, fontSize: 14, cursor: "pointer" }}>← Back</button>
        <button onClick={next} style={{ flex: 2, padding: "14px", borderRadius: 12, background: COLORS.accent, border: "none", color: "#0F0F13", fontWeight: 700, fontSize: 15, cursor: "pointer" }}>Proceed to Payment →</button>
      </div>
    </div>
  );
}

function PaymentStep({ next, back }) {
  const [method, setMethod] = useState("card");
  const [card, setCard] = useState({ number: "", name: "", expiry: "", cvv: "" });
  const [upi, setUpi] = useState("");
  const [saving, setSaving] = useState(false);

  const handlePay = () => {
    setSaving(true);
    setTimeout(() => { setSaving(false); next(); }, 1800);
  };

  return (
    <div style={{ animation: "fadeIn 0.35s ease" }}>
      <h2 style={{ fontSize: 22, fontWeight: 700, color: COLORS.text, marginBottom: 6, fontFamily: "'Playfair Display', serif" }}>Secure Payment</h2>
      <p style={{ color: COLORS.textMuted, fontSize: 14, marginBottom: 20 }}>All transactions are 256-bit SSL encrypted</p>

      <div style={{ display: "flex", gap: 8, marginBottom: 22, flexWrap: "wrap" }}>
        {PAYMENT_METHODS.map(pm => (
          <button key={pm.id} onClick={() => setMethod(pm.id)} style={{
            padding: "10px 14px", borderRadius: 10,
            background: method === pm.id ? COLORS.accentMuted : COLORS.surface,
            border: `1.5px solid ${method === pm.id ? COLORS.accent : COLORS.border}`,
            color: method === pm.id ? COLORS.accentLight : COLORS.textMuted,
            cursor: "pointer", display: "flex", alignItems: "center", gap: 6, fontSize: 13, fontWeight: 500, transition: "all 0.2s"
          }}>
            <span style={{ fontSize: 16 }}>{pm.icon}</span> {pm.label}
          </button>
        ))}
      </div>

      <div style={{ background: COLORS.surface, border: `1px solid ${COLORS.border}`, borderRadius: 14, padding: "22px 20px", minHeight: 180, marginBottom: 20 }}>
        {method === "card" && (
          <div>
            <div style={{ background: "linear-gradient(135deg, #1E1A2E 0%, #2A2040 100%)", borderRadius: 12, padding: "20px 22px", marginBottom: 20, position: "relative", overflow: "hidden" }}>
              <div style={{ position: "absolute", top: -20, right: -20, width: 120, height: 120, borderRadius: "50%", background: "#C8A96E15" }} />
              <div style={{ position: "absolute", top: 10, right: 10, width: 80, height: 80, borderRadius: "50%", background: "#C8A96E08" }} />
              <p style={{ color: COLORS.textDim, fontSize: 11, letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 16 }}>Card Number</p>
              <p style={{ fontFamily: "monospace", fontSize: 18, color: COLORS.text, letterSpacing: "0.2em", marginBottom: 20 }}>
                {(card.number || "0000 0000 0000 0000").replace(/(\d{4})/g, "$1 ").trim()}
              </p>
              <div style={{ display: "flex", justifyContent: "space-between" }}>
                <div>
                  <p style={{ color: COLORS.textDim, fontSize: 10, textTransform: "uppercase", letterSpacing: "0.08em" }}>Card Holder</p>
                  <p style={{ color: COLORS.text, fontSize: 13, fontWeight: 600 }}>{card.name || "YOUR NAME"}</p>
                </div>
                <div>
                  <p style={{ color: COLORS.textDim, fontSize: 10, textTransform: "uppercase", letterSpacing: "0.08em" }}>Expires</p>
                  <p style={{ color: COLORS.text, fontSize: 13, fontWeight: 600 }}>{card.expiry || "MM/YY"}</p>
                </div>
                <div style={{ width: 44, height: 28, borderRadius: 4, background: COLORS.accent, opacity: 0.85 }} />
              </div>
            </div>
            {[["Card Number", "number", "1234 5678 9012 3456"], ["Name on Card", "name", "Arjun Mehta"], ["Expiry (MM/YY)", "expiry", "08/27"], ["CVV", "cvv", "•••"]].map(([label, key, ph]) => (
              <div key={key} style={{ marginBottom: 12 }}>
                <label style={{ fontSize: 11, color: COLORS.textDim, textTransform: "uppercase", letterSpacing: "0.08em", display: "block", marginBottom: 5 }}>{label}</label>
                <input value={card[key]} onChange={e => setCard(c => ({ ...c, [key]: e.target.value }))}
                  placeholder={ph} type={key === "cvv" ? "password" : "text"}
                  style={{
                    width: "100%", padding: "11px 14px", borderRadius: 8, border: `1px solid ${COLORS.border}`,
                    background: COLORS.bg, color: COLORS.text, fontSize: 14, outline: "none", boxSizing: "border-box"
                  }} />
              </div>
            ))}
          </div>
        )}

        {method === "upi" && (
          <div>
            <p style={{ color: COLORS.textMuted, fontSize: 14, marginBottom: 16 }}>Enter your UPI ID to pay instantly</p>
            <div style={{ display: "flex", gap: 10, marginBottom: 20 }}>
              {["gpay", "phonepe", "paytm"].map(app => (
                <div key={app} style={{ flex: 1, background: COLORS.surfaceAlt, borderRadius: 10, padding: "12px 8px", textAlign: "center", cursor: "pointer", border: `1px solid ${COLORS.border}` }}>
                  <p style={{ fontSize: 20 }}>{app === "gpay" ? "🔵" : app === "phonepe" ? "🟣" : "🔷"}</p>
                  <p style={{ fontSize: 12, color: COLORS.textMuted, marginTop: 4 }}>{app === "gpay" ? "GPay" : app === "phonepe" ? "PhonePe" : "Paytm"}</p>
                </div>
              ))}
            </div>
            <label style={{ fontSize: 11, color: COLORS.textDim, textTransform: "uppercase", letterSpacing: "0.08em", display: "block", marginBottom: 5 }}>UPI ID</label>
            <input value={upi} onChange={e => setUpi(e.target.value)} placeholder="yourname@upi"
              style={{ width: "100%", padding: "11px 14px", borderRadius: 8, border: `1px solid ${COLORS.border}`, background: COLORS.bg, color: COLORS.text, fontSize: 14, outline: "none", boxSizing: "border-box" }} />
          </div>
        )}

        {method === "wallet" && (
          <div>
            <p style={{ color: COLORS.textMuted, fontSize: 14, marginBottom: 14 }}>Choose your preferred wallet</p>
            {[["Paytm Wallet", "🔷", "₹2,500 available"], ["Amazon Pay", "🟠", "₹500 available"], ["Mobikwik", "🔵", "₹0 available"]].map(([name, ico, bal]) => (
              <div key={name} style={{ display: "flex", alignItems: "center", gap: 12, padding: "12px 0", borderBottom: `1px solid ${COLORS.border}` }}>
                <span style={{ fontSize: 22 }}>{ico}</span>
                <div style={{ flex: 1 }}>
                  <p style={{ color: COLORS.text, fontSize: 14, fontWeight: 500 }}>{name}</p>
                  <p style={{ color: COLORS.textDim, fontSize: 12 }}>{bal}</p>
                </div>
                <button style={{ padding: "6px 14px", borderRadius: 8, background: COLORS.accentMuted, border: `1px solid ${COLORS.accent}`, color: COLORS.accent, fontSize: 12, fontWeight: 600, cursor: "pointer" }}>Pay</button>
              </div>
            ))}
          </div>
        )}

        {method === "emi" && (
          <div>
            <p style={{ color: COLORS.textMuted, fontSize: 14, marginBottom: 14 }}>No Cost EMI available on your card</p>
            {[[3, 2711], [6, 1390], [9, 948], [12, 726]].map(([months, emi]) => (
              <div key={months} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "12px 14px", borderRadius: 10, background: COLORS.surfaceAlt, marginBottom: 8, border: `1px solid ${COLORS.border}` }}>
                <div>
                  <p style={{ color: COLORS.text, fontSize: 14, fontWeight: 600 }}>{months} months</p>
                  <p style={{ color: COLORS.textDim, fontSize: 12 }}>No cost EMI</p>
                </div>
                <div style={{ textAlign: "right" }}>
                  <p style={{ color: COLORS.accentLight, fontWeight: 700, fontSize: 15 }}>₹{emi.toLocaleString("en-IN")}/mo</p>
                  <p style={{ color: COLORS.textDim, fontSize: 11 }}>Total {fmt(emi * months)}</p>
                </div>
              </div>
            ))}
          </div>
        )}

        {method === "cod" && (
          <div style={{ textAlign: "center", padding: "24px 0" }}>
            <div style={{ fontSize: 52, marginBottom: 12 }}>📦</div>
            <p style={{ color: COLORS.text, fontSize: 16, fontWeight: 600, marginBottom: 6 }}>Cash on Delivery</p>
            <p style={{ color: COLORS.textMuted, fontSize: 13, lineHeight: 1.6 }}>Pay with cash when your order arrives.<br />Additional ₹40 COD handling fee applies.</p>
            <div style={{ marginTop: 16, background: COLORS.surfaceAlt, borderRadius: 10, padding: "12px 16px", display: "inline-block", border: `1px solid ${COLORS.border}` }}>
              <p style={{ color: COLORS.textMuted, fontSize: 13 }}>Total payable at delivery: <span style={{ color: COLORS.accentLight, fontWeight: 700 }}>₹{(total + 40).toLocaleString("en-IN")}</span></p>
            </div>
          </div>
        )}
      </div>

      <div style={{ background: COLORS.successBg, border: `1px solid ${COLORS.success}30`, borderRadius: 10, padding: "10px 16px", marginBottom: 20, display: "flex", alignItems: "center", gap: 8 }}>
        <span style={{ color: COLORS.success, fontSize: 14 }}>🔒</span>
        <p style={{ color: COLORS.success, fontSize: 12.5 }}>Your payment info is encrypted and secure. We never store card details.</p>
      </div>

      <div style={{ display: "flex", gap: 10 }}>
        <button onClick={back} style={{ flex: 1, padding: "14px", borderRadius: 12, background: "transparent", border: `1.5px solid ${COLORS.border}`, color: COLORS.textMuted, fontWeight: 600, fontSize: 14, cursor: "pointer" }}>← Back</button>
        <button onClick={handlePay} disabled={saving} style={{
          flex: 2, padding: "14px", borderRadius: 12, background: saving ? COLORS.surfaceAlt : COLORS.accent,
          border: "none", color: saving ? COLORS.textMuted : "#0F0F13", fontWeight: 700, fontSize: 15, cursor: saving ? "not-allowed" : "pointer", transition: "all 0.2s"
        }}>
          {saving ? "Processing…" : `Pay ${fmt(total)} →`}
        </button>
      </div>
    </div>
  );
}

function ConfirmedStep() {
  return (
    <div style={{ animation: "fadeIn 0.4s ease", textAlign: "center", padding: "20px 0" }}>
      <div style={{ width: 80, height: 80, borderRadius: "50%", background: COLORS.successBg, border: `2px solid ${COLORS.success}`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 36, margin: "0 auto 20px" }}>✓</div>
      <h2 style={{ fontSize: 26, fontWeight: 800, color: COLORS.text, marginBottom: 8, fontFamily: "'Playfair Display', serif" }}>Order Placed!</h2>
      <p style={{ color: COLORS.textMuted, fontSize: 14, lineHeight: 1.7, marginBottom: 28 }}>
        Thank you for your order.<br />Your order #BB2024-7831 has been confirmed.
      </p>
      <div style={{ background: COLORS.surface, borderRadius: 14, padding: "18px 20px", textAlign: "left", marginBottom: 24, border: `1px solid ${COLORS.border}` }}>
        {[["Estimated Delivery", "2–4 Business Days"], ["Payment", fmt(total) + " via UPI"], ["Shipped to", "42, Saffron Heights, Surat"]].map(([k, v]) => (
          <div key={k} style={{ display: "flex", justifyContent: "space-between", padding: "8px 0", borderBottom: `1px solid ${COLORS.border}` }}>
            <span style={{ color: COLORS.textMuted, fontSize: 13 }}>{k}</span>
            <span style={{ color: COLORS.text, fontSize: 13, fontWeight: 500 }}>{v}</span>
          </div>
        ))}
      </div>
      <button style={{ width: "100%", padding: "15px", borderRadius: 12, background: COLORS.accent, border: "none", color: "#0F0F13", fontWeight: 700, fontSize: 15, cursor: "pointer" }}>
        Track Your Order
      </button>
      <button style={{ marginTop: 10, width: "100%", padding: "13px", borderRadius: 12, background: "transparent", border: `1.5px solid ${COLORS.border}`, color: COLORS.textMuted, fontWeight: 600, fontSize: 14, cursor: "pointer" }}>
        Continue Shopping
      </button>
    </div>
  );
}

export default function CheckoutFlow() {
  const [step, setStep] = useState(0);
  const [selectedAddr, setSelectedAddr] = useState(1);

  return (
    <div style={{ minHeight: "100vh", background: COLORS.bg, display: "flex", alignItems: "flex-start", justifyContent: "center", padding: "32px 16px", fontFamily: "'DM Sans', sans-serif", boxSizing: "border-box" }}>
      <link href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700;800&family=DM+Sans:wght@400;500;600;700;800&display=swap" rel="stylesheet" />
      <style>{`@keyframes fadeIn { from { opacity: 0; transform: translateY(12px); } to { opacity: 1; transform: translateY(0); } } * { box-sizing: border-box; margin: 0; padding: 0; } p { margin: 0; }`}</style>

      <div style={{ width: "100%", maxWidth: 560 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 32 }}>
          <div style={{ width: 36, height: 36, borderRadius: 10, background: COLORS.accent, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18 }}>🛍</div>
          <div>
            <p style={{ fontSize: 15, fontWeight: 700, color: COLORS.text }}>ShopLux</p>
            <p style={{ fontSize: 11, color: COLORS.textDim }}>by Brainybeam Info-Tech</p>
          </div>
          <div style={{ marginLeft: "auto", background: COLORS.surface, border: `1px solid ${COLORS.border}`, borderRadius: 20, padding: "5px 12px" }}>
            <span style={{ color: COLORS.accentLight, fontSize: 13, fontWeight: 600 }}>{fmt(total)}</span>
          </div>
        </div>

        <StepIndicator current={step} />

        <div style={{ background: COLORS.surface, border: `1px solid ${COLORS.border}`, borderRadius: 20, padding: "28px 28px 24px" }}>
          {step === 0 && <AddressStep selected={selectedAddr} setSelected={setSelectedAddr} next={() => setStep(1)} />}
          {step === 1 && <OrderReviewStep next={() => setStep(2)} back={() => setStep(0)} />}
          {step === 2 && <PaymentStep next={() => setStep(3)} back={() => setStep(1)} />}
          {step === 3 && <ConfirmedStep />}
        </div>

        <p style={{ textAlign: "center", color: COLORS.textDim, fontSize: 12, marginTop: 20 }}>
          🔒 Secured by Razorpay · SSL Encrypted · PCI-DSS Compliant
        </p>
      </div>
    </div>
  );
}