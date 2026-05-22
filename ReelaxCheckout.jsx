import { useState } from "react";
import {
  Search,
  Zap,
  Plus,
  User,
  Menu,
  ArrowLeft,
  Wallet,
  Tag,
  ChevronDown,
  ChevronUp,
  Circle,
  CheckCircle2,
  RefreshCw,
} from "lucide-react";

// ─── Design Tokens ────────────────────────────────────────────────────────────
const colors = {
  bgOuter: "#1a1a2e",
  bgPage: "#f3f4f6",
  white: "#ffffff",
  border: "#e5e7eb",
  borderFocus: "#3b82f6",
  text: "#111827",
  textMuted: "#6b7280",
  textLight: "#9ca3af",
  primary: "#2563eb",
  primaryHover: "#1d4ed8",
  planBorder: "#6d28d9",
  planLabel: "#6d28d9",
  upgradeBtn: "#ede9fe",
  upgradeBtnText: "#5b21b6",
  walletApply: "#2563eb",
  totalBlue: "#2563eb",
  proceedBtn: "#2563eb",
  cancelText: "#374151",
  saveBtn: "#2563eb",
  tagColor: "#6b7280",
  successGreen: "#16a34a",
  navbarBg: "#ffffff",
  navbarBorder: "#e5e7eb",
  upgradeBg: "#f59e0b",
  upgradeText: "#ffffff",
};

// ─── Navbar ───────────────────────────────────────────────────────────────────
function Navbar() {
  return (
    <header
      style={{
        background: colors.navbarBg,
        borderBottom: `1px solid ${colors.navbarBorder}`,
        padding: "0 24px",
        height: "56px",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        gap: "16px",
      }}
    >
      {/* Search */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          background: "#f9fafb",
          border: `1px solid ${colors.border}`,
          borderRadius: "8px",
          padding: "0 12px",
          height: "36px",
          width: "260px",
          gap: "8px",
        }}
      >
        <Search size={14} color={colors.textLight} />
        <span style={{ fontSize: "13px", color: colors.textLight }}>
          Find influencers to collaborate with
        </span>
      </div>

      {/* Right controls */}
      <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
        <button
          style={{
            display: "flex",
            alignItems: "center",
            gap: "5px",
            background: colors.upgradeBg,
            color: colors.upgradeText,
            border: "none",
            borderRadius: "6px",
            padding: "6px 12px",
            fontSize: "12px",
            fontWeight: 600,
            cursor: "pointer",
          }}
        >
          <Zap size={12} />
          Upgrade
        </button>

        <button
          style={{
            display: "flex",
            alignItems: "center",
            gap: "5px",
            background: colors.white,
            color: colors.text,
            border: `1px solid ${colors.border}`,
            borderRadius: "6px",
            padding: "6px 12px",
            fontSize: "12px",
            fontWeight: 600,
            cursor: "pointer",
          }}
        >
          <Plus size={12} />
          Create C...
        </button>

        {/* Avatar */}
        <div
          style={{
            width: "32px",
            height: "32px",
            borderRadius: "50%",
            background: "#1e3a5f",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            color: "#fff",
            fontSize: "13px",
            fontWeight: 700,
          }}
        >
          M
        </div>

        <User size={18} color={colors.textMuted} style={{ cursor: "pointer" }} />
        <Menu size={18} color={colors.textMuted} style={{ cursor: "pointer" }} />
      </div>
    </header>
  );
}

// ─── Input Field ──────────────────────────────────────────────────────────────
function InputField({ label, optional, placeholder, value, onChange, type = "text" }) {
  const [focused, setFocused] = useState(false);
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
      <label
        style={{
          fontSize: "13px",
          color: colors.text,
          fontWeight: 400,
        }}
      >
        {label}{" "}
        {optional && (
          <span style={{ color: colors.textLight, fontWeight: 400 }}>(Optional)</span>
        )}
      </label>
      <input
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        style={{
          height: "38px",
          borderRadius: "6px",
          border: `1px solid ${focused ? colors.borderFocus : colors.border}`,
          padding: "0 12px",
          fontSize: "13px",
          color: colors.text,
          outline: "none",
          background: colors.white,
          transition: "border-color 0.15s",
          boxSizing: "border-box",
          width: "100%",
        }}
      />
    </div>
  );
}

// ─── Select Field ─────────────────────────────────────────────────────────────
function SelectField({ label, placeholder, options, value, onChange }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
      <label style={{ fontSize: "13px", color: colors.text, fontWeight: 400 }}>
        {label}
      </label>
      <div style={{ position: "relative" }}>
        <select
          value={value}
          onChange={onChange}
          style={{
            width: "100%",
            height: "38px",
            borderRadius: "6px",
            border: `1px solid ${colors.border}`,
            padding: "0 36px 0 12px",
            fontSize: "13px",
            color: value ? colors.text : colors.textLight,
            outline: "none",
            background: colors.white,
            appearance: "none",
            cursor: "pointer",
            boxSizing: "border-box",
          }}
        >
          <option value="">{placeholder}</option>
          {options.map((o) => (
            <option key={o} value={o}>{o}</option>
          ))}
        </select>
        <ChevronDown
          size={14}
          color={colors.textLight}
          style={{ position: "absolute", right: "10px", top: "50%", transform: "translateY(-50%)", pointerEvents: "none" }}
        />
      </div>
    </div>
  );
}

// ─── Coupon Row ───────────────────────────────────────────────────────────────
function CouponRow({ code, description, selected, onSelect }) {
  return (
    <div
      onClick={onSelect}
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        border: `1px solid ${selected ? colors.primary : colors.border}`,
        borderRadius: "8px",
        padding: "10px 14px",
        cursor: "pointer",
        background: selected ? "#eff6ff" : colors.white,
        transition: "all 0.15s",
      }}
    >
      <div>
        <span style={{ fontSize: "13px", fontWeight: 700, color: colors.text }}>
          {code}
        </span>
        <span style={{ fontSize: "12px", color: colors.textMuted, marginLeft: "8px" }}>
          {description}
        </span>
      </div>
      {selected ? (
        <CheckCircle2 size={16} color={colors.primary} fill={colors.primary} style={{ color: "#fff" }} />
      ) : (
        <div
          style={{
            width: "16px",
            height: "16px",
            borderRadius: "50%",
            border: `1.5px solid ${colors.border}`,
          }}
        />
      )}
    </div>
  );
}

// ─── Main Page ────────────────────────────────────────────────────────────────
export default function ReelaxCheckout() {
  // Billing form state
  const [form, setForm] = useState({
    companyName: "abhigyan",
    email: "abhigyan.pandey@getreelax.com",
    gst: "",
    pan: "",
    premise: "",
    street: "",
    state: "",
    city: "",
    country: "India",
    pincode: "",
  });

  // Coupon state
  const [couponOpen, setCouponOpen] = useState(true);
  const [couponInput, setCouponInput] = useState("");
  const [selectedCoupon, setSelectedCoupon] = useState("WELCOME20");
  const [walletApplied, setWalletApplied] = useState(false);

  const subtotal = 14999;
  const gstRate = 0.18;
  const tax = Math.round(subtotal * gstRate * 100) / 100;
  const walletBalance = 500;
  const discount = selectedCoupon === "WELCOME20" ? subtotal * 0.2 : selectedCoupon === "ANNUAL50" ? subtotal * 0.5 : 0;
  const walletDeduction = walletApplied ? walletBalance : 0;
  const total = subtotal + tax - walletDeduction;

  const setField = (key) => (e) =>
    setForm((prev) => ({ ...prev, [key]: e.target.value }));

  const indianStates = [
    "Andhra Pradesh","Telangana","Karnataka","Tamil Nadu","Maharashtra",
    "Delhi","Gujarat","Rajasthan","Uttar Pradesh","West Bengal",
  ];

  return (
    <div style={{ fontFamily: "'Inter', 'Segoe UI', sans-serif", minHeight: "100vh", background: colors.bgPage }}>
      <Navbar />

      {/* Page body */}
      <div style={{ maxWidth: "1100px", margin: "0 auto", padding: "24px 16px" }}>
        {/* Back to plans */}
        <button
          style={{
            display: "flex",
            alignItems: "center",
            gap: "6px",
            background: "none",
            border: "none",
            cursor: "pointer",
            fontSize: "13px",
            color: colors.textMuted,
            marginBottom: "24px",
            padding: 0,
          }}
        >
          <ArrowLeft size={14} />
          Back to plans
        </button>

        {/* Two-column layout */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 340px",
            gap: "24px",
            alignItems: "start",
          }}
        >
          {/* ── LEFT: Billing Form ── */}
          <div
            style={{
              background: colors.white,
              borderRadius: "12px",
              padding: "28px 28px 24px",
              boxShadow: "0 1px 3px rgba(0,0,0,0.07)",
            }}
          >
            <h1 style={{ fontSize: "20px", fontWeight: 700, color: colors.text, marginBottom: "20px" }}>
              Review your details
            </h1>

            <h2 style={{ fontSize: "15px", fontWeight: 600, color: colors.text, marginBottom: "20px" }}>
              Billing Information
            </h2>

            {/* Row 1: Company + Email */}
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px", marginBottom: "16px" }}>
              <InputField
                label="Company Name"
                placeholder="Company Name"
                value={form.companyName}
                onChange={setField("companyName")}
              />
              <InputField
                label="Email"
                placeholder="Email"
                value={form.email}
                onChange={setField("email")}
                type="email"
              />
            </div>

            {/* Row 2: GST + PAN */}
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px", marginBottom: "16px" }}>
              <InputField
                label="GST Number"
                optional
                placeholder="GST Number"
                value={form.gst}
                onChange={setField("gst")}
              />
              <InputField
                label="PAN Number"
                optional
                placeholder="PAN Number"
                value={form.pan}
                onChange={setField("pan")}
              />
            </div>

            {/* Row 3: Premise + Street */}
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px", marginBottom: "16px" }}>
              <InputField
                label="Premise/House no."
                placeholder="Premise/House no."
                value={form.premise}
                onChange={setField("premise")}
              />
              <InputField
                label="Street"
                placeholder="Street"
                value={form.street}
                onChange={setField("street")}
              />
            </div>

            {/* Row 4: State + City */}
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px", marginBottom: "16px" }}>
              <SelectField
                label="State"
                placeholder="Select state"
                options={indianStates}
                value={form.state}
                onChange={setField("state")}
              />
              <SelectField
                label="City"
                placeholder="Select city"
                options={["Hyderabad","Bengaluru","Mumbai","Chennai","Delhi","Pune","Kolkata"]}
                value={form.city}
                onChange={setField("city")}
              />
            </div>

            {/* Row 5: Country + Pincode */}
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px", marginBottom: "28px" }}>
              <InputField
                label="Country"
                placeholder="Country"
                value={form.country}
                onChange={setField("country")}
              />
              <InputField
                label="Pin Code"
                placeholder="Pincode"
                value={form.pincode}
                onChange={setField("pincode")}
              />
            </div>

            {/* Action buttons */}
            <div style={{ display: "flex", justifyContent: "flex-end", gap: "10px" }}>
              <button
                style={{
                  padding: "9px 20px",
                  borderRadius: "8px",
                  border: `1px solid ${colors.border}`,
                  background: colors.white,
                  color: colors.cancelText,
                  fontSize: "13px",
                  fontWeight: 600,
                  cursor: "pointer",
                }}
              >
                Cancel
              </button>
              <button
                style={{
                  padding: "9px 20px",
                  borderRadius: "8px",
                  border: "none",
                  background: colors.saveBtn,
                  color: colors.white,
                  fontSize: "13px",
                  fontWeight: 600,
                  cursor: "pointer",
                }}
              >
                Save Details
              </button>
            </div>
          </div>

          {/* ── RIGHT: Order Summary ── */}
          <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
            {/* Order Summary card */}
            <div
              style={{
                background: colors.white,
                borderRadius: "12px",
                padding: "20px",
                boxShadow: "0 1px 3px rgba(0,0,0,0.07)",
              }}
            >
              <h2 style={{ fontSize: "17px", fontWeight: 700, color: colors.text, marginBottom: "16px" }}>
                Order Summary
              </h2>

              {/* Plan box */}
              <div
                style={{
                  border: `2px solid ${colors.planBorder}`,
                  borderRadius: "10px",
                  padding: "14px 16px",
                  marginBottom: "14px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                }}
              >
                <div>
                  <div style={{ fontSize: "22px", fontWeight: 800, color: colors.text }}>
                    ₹4,999
                    <span style={{ fontSize: "13px", fontWeight: 400, color: colors.textMuted }}> /month</span>
                  </div>
                  <div style={{ fontSize: "12px", color: colors.textMuted, marginTop: "2px" }}>
                    Includes 5,000 credits/mo.
                  </div>
                </div>
                <div style={{ textAlign: "right" }}>
                  <div style={{ fontSize: "10px", fontWeight: 700, color: colors.planLabel, letterSpacing: "0.05em", marginBottom: "2px" }}>
                    SELECTED PLAN
                  </div>
                  <div style={{ fontSize: "16px", fontWeight: 700, color: colors.text }}>Startup</div>
                </div>
              </div>

              {/* Upgrade button */}
              <button
                style={{
                  width: "100%",
                  padding: "9px",
                  borderRadius: "8px",
                  border: `1px solid ${colors.border}`,
                  background: colors.white,
                  color: colors.upgradeBtnText,
                  fontSize: "13px",
                  fontWeight: 600,
                  cursor: "pointer",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: "6px",
                }}
              >
                <RefreshCw size={13} />
                Upgrade to Growth Plan
              </button>
            </div>

            {/* Wallet + Coupon card */}
            <div
              style={{
                background: colors.white,
                borderRadius: "12px",
                padding: "16px 20px",
                boxShadow: "0 1px 3px rgba(0,0,0,0.07)",
              }}
            >
              {/* Wallet Balance */}
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  marginBottom: "16px",
                  paddingBottom: "16px",
                  borderBottom: `1px solid ${colors.border}`,
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                  <Wallet size={16} color={colors.textMuted} />
                  <div>
                    <div style={{ fontSize: "13px", fontWeight: 600, color: colors.text }}>
                      Wallet Balance
                    </div>
                    <div style={{ fontSize: "12px", color: colors.textMuted }}>
                      ₹500.00 available
                    </div>
                  </div>
                </div>
                <button
                  onClick={() => setWalletApplied(!walletApplied)}
                  style={{
                    padding: "5px 14px",
                    borderRadius: "6px",
                    border: `1px solid ${walletApplied ? colors.successGreen : colors.primary}`,
                    background: walletApplied ? "#f0fdf4" : colors.white,
                    color: walletApplied ? colors.successGreen : colors.primary,
                    fontSize: "12px",
                    fontWeight: 700,
                    cursor: "pointer",
                  }}
                >
                  {walletApplied ? "Applied ✓" : "Apply"}
                </button>
              </div>

              {/* Apply Coupon section */}
              <div>
                <button
                  onClick={() => setCouponOpen(!couponOpen)}
                  style={{
                    width: "100%",
                    background: "none",
                    border: "none",
                    cursor: "pointer",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    padding: 0,
                    marginBottom: couponOpen ? "12px" : 0,
                  }}
                >
                  <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                    <Tag size={14} color={colors.textMuted} />
                    <span style={{ fontSize: "13px", fontWeight: 600, color: colors.text }}>
                      Apply Coupon
                    </span>
                  </div>
                  {couponOpen ? (
                    <ChevronUp size={14} color={colors.textMuted} />
                  ) : (
                    <ChevronDown size={14} color={colors.textMuted} />
                  )}
                </button>

                {couponOpen && (
                  <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
                    {/* Coupon input */}
                    <input
                      type="text"
                      placeholder="Enter coupon code"
                      value={couponInput}
                      onChange={(e) => setCouponInput(e.target.value)}
                      style={{
                        height: "36px",
                        border: `1px solid ${colors.border}`,
                        borderRadius: "8px",
                        padding: "0 12px",
                        fontSize: "13px",
                        outline: "none",
                        color: colors.text,
                        boxSizing: "border-box",
                        width: "100%",
                      }}
                    />

                    {/* Coupon options */}
                    <CouponRow
                      code="WELCOME20"
                      description="20% off on your first month"
                      selected={selectedCoupon === "WELCOME20"}
                      onSelect={() => setSelectedCoupon(selectedCoupon === "WELCOME20" ? "" : "WELCOME20")}
                    />
                    <CouponRow
                      code="ANNUAL50"
                      description="50% off on annual plans"
                      selected={selectedCoupon === "ANNUAL50"}
                      onSelect={() => setSelectedCoupon(selectedCoupon === "ANNUAL50" ? "" : "ANNUAL50")}
                    />
                  </div>
                )}
              </div>
            </div>

            {/* Totals card */}
            <div
              style={{
                background: colors.white,
                borderRadius: "12px",
                padding: "20px",
                boxShadow: "0 1px 3px rgba(0,0,0,0.07)",
              }}
            >
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "8px" }}>
                <span style={{ fontSize: "13px", color: colors.textMuted }}>Subtotal</span>
                <span style={{ fontSize: "13px", color: colors.text, fontWeight: 500 }}>
                  ₹{subtotal.toLocaleString("en-IN")}.00
                </span>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "16px" }}>
                <span style={{ fontSize: "13px", color: colors.textMuted }}>Tax (18% GST)</span>
                <span style={{ fontSize: "13px", color: colors.text, fontWeight: 500 }}>
                  ₹{tax.toLocaleString("en-IN", { minimumFractionDigits: 2 })}
                </span>
              </div>

              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  borderTop: `1px solid ${colors.border}`,
                  paddingTop: "14px",
                  marginBottom: "16px",
                }}
              >
                <span style={{ fontSize: "14px", fontWeight: 700, color: colors.text }}>
                  Total due today
                </span>
                <span style={{ fontSize: "20px", fontWeight: 800, color: colors.totalBlue }}>
                  {total.toLocaleString("en-IN", { minimumFractionDigits: 2 })}
                </span>
              </div>

              <button
                style={{
                  width: "100%",
                  padding: "12px",
                  borderRadius: "8px",
                  border: "none",
                  background: colors.proceedBtn,
                  color: colors.white,
                  fontSize: "14px",
                  fontWeight: 700,
                  cursor: "pointer",
                  letterSpacing: "0.01em",
                }}
              >
                Proceed to Payment
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Responsive styles injected */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap');
        * { box-sizing: border-box; }
        body { margin: 0; }
        @media (max-width: 768px) {
          .checkout-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </div>
  );
}
