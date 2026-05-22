figma-assignment/
├── public/
│   └── favicon.ico
├── src/
│   ├── assets/
│   │   └── preview.png
│   ├── components/
│   │   ├── common/
│   │   │   ├── InputField.jsx       # Reusable text input with focus state
│   │   │   └── SelectField.jsx      # Reusable dropdown with custom chevron
│   │   ├── layout/
│   │   │   └── Navbar.jsx           # Top navigation bar
│   │   └── checkout/
│   │       ├── BillingForm.jsx      # Left panel — billing details form
│   │       ├── OrderSummary.jsx     # Right panel — plan & pricing card
│   │       ├── WalletBalance.jsx    # Wallet apply section
│   │       ├── CouponSection.jsx    # Collapsible coupon selector
│   │       └── CouponRow.jsx        # Individual coupon option row
│   ├── ReelaxCheckout.jsx           # Main page assembling all components
│   ├── index.css                    # Global styles & Google Fonts import
│   └── main.jsx                     # React root entry point
├── tailwind.config.js
├── package.json
└── README.md



Navbar
Top bar with a search input ("Find influencers to collaborate with"), an Upgrade button, a Create Campaign button, user avatar, profile icon, and hamburger menu.
InputField
Reusable controlled input with label, optional badge, placeholder, and a blue focus-ring border transition. Accepts label, optional, placeholder, value, and onChange props.
SelectField
Styled <select> dropdown with a custom ChevronDown icon overlay. Used for State and City fields.
BillingForm (left panel)
Two-column grid form with fields: Company Name, Email, GST Number (optional), PAN Number (optional), Premise/House No., Street, State, City, Country, Pin Code. Includes Cancel and Save Details action buttons.
OrderSummary (right panel — top card)
Displays the selected plan (₹4,999/month — Startup), plan label, credits info, and an Upgrade to Growth Plan button.
WalletBalance
Shows available wallet balance (₹500.00) with a toggleable Apply button. Turns green with a checkmark when applied and deducts from total.
CouponSection
Collapsible section with a coupon code text input and two selectable coupon rows:

WELCOME20 — 20% off on first month
ANNUAL50 — 50% off on annual plans

CouponRow
Individual coupon card with selected/unselected radio-style indicator. Clicking toggles selection.
Total Calculation

Subtotal: ₹14,999.00
Tax (18% GST): ₹1,079.64
Wallet deduction (if applied): –₹500.00
Total Due Today displayed in blue bold text
