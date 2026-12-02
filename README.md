# DATEWISENZ 🇳🇿

### Agreement Date Calculator & Working-Day Engine for New Zealand

**Calculate. Track. Settle.**

DATEWISENZ is a New Zealand-focused agreement date calculation application designed to simplify complex working-day calculations for property and business sale and purchase agreements.

Built around New Zealand working-day conventions and ADLS/REINZ-style agreement workflows, DATEWISENZ helps users calculate important contractual dates, track conditions, identify settlement deadlines, and understand how dates are derived.

The application brings agreement information, working-day calculations, settlement conditions, and important deadlines together in one interface.

---

## Overview

Calculating dates in New Zealand property and business agreements involves more than simply adding calendar days.

Weekends, public holidays, regional anniversary days, Christmas exclusions, conditional clauses, and settlement provisions can all affect the resulting dates.

DATEWISENZ aims to simplify this process through a structured calculation engine that accounts for relevant working-day rules and agreement conditions.

### Key Features

- **Dual Agreement Modes:** Separate workflows for Property and Business sale agreements.
- **Working-Day Calculator:** Calculate contractual dates while accounting for non-working days.
- **New Zealand Holiday Awareness:** Account for applicable public holidays and regional anniversary days.
- **Agreement Conditions:** Work with common contractual conditions and their deadlines.
- **Settlement Calculations:** Calculate settlement dates using configurable agreement conditions.
- **Quick Presets:** Start calculations using predefined agreement templates.
- **Calculation Breakdown:** Understand which days were counted or excluded.
- **Interactive Calendar:** Visualize agreement dates, settlement dates, and other important deadlines.
- **Responsive Interface:** Designed for desktop and mobile use.

---

## Application Modules

### 1. Property Calculator

Designed for property sale and purchase agreement workflows.

The calculator supports common property-related conditions, including:

- Finance
- LIM
- Building inspection
- Toxicology
- Overseas Investment Office (OIA)
- Land Act
- Solicitor approval
- Title approval
- Resource consent
- Due diligence
- Third-party consent
- Director ratification
- Vendor-related conditions
- Other configurable contractual conditions

Each condition can have relevant parameters such as a deadline, time unit, calculation starting point, and condition type.

### 2. Business Calculator

A dedicated workflow for business sale and purchase agreements.

It provides a separate calculation mode for business transactions, allowing users to enter agreement information and apply relevant business agreement presets and conditions.

### 3. Working-Day Calculation Engine

The calculation engine is the core of DATEWISENZ.

It is designed to calculate contractual dates while accounting for New Zealand working-day conventions.

Supported calculation considerations include:

| Rule | Description |
|---|---|
| Weekends | Saturdays and Sundays are excluded |
| Public holidays | Applicable New Zealand public holidays |
| Mondayisation | Observed public holiday dates |
| Easter | Relevant Easter holiday dates |
| Matariki | New Zealand Matariki holiday |
| Regional anniversaries | Relevant regional anniversary exclusions |
| Christmas exclusion | Applicable Christmas and New Year shutdown periods |
| Working-day counting | Forward and backward date calculations |

The engine also supports different date calculation units, including working days, calendar days, and months where applicable.

### 4. Agreement Conditions

DATEWISENZ uses structured agreement conditions to determine important contractual deadlines.

Conditions can include:

- Condition name
- Agreement clause reference
- Default duration
- Duration unit
- Calculation starting point
- Condition category
- LIM-specific handling where applicable

The application can use active conditions to determine important agreement milestones, including unconditional dates.

### 5. Settlement Calculations

Settlement dates can depend on the agreement's conditions and specified calculation rules.

The calculation workflow is designed to support:

- Settlement calculated from the agreement date.
- Settlement calculated from the unconditional date.
- Working-day-based settlement periods.
- Calendar-based date periods.
- Month-based settlement periods.
- Special-date handling.

### 6. Calculation Audit & Results

DATEWISENZ is designed to make date calculations understandable rather than simply returning a final date.

The results interface includes calculation summaries and working-day logs.

Users can inspect:
- Calculated dates.
- Counted working days.
- Excluded dates.
- Reasons for excluded days.
- Important contractual milestones.

---

## Interactive Calendar

The calendar provides a visual overview of important agreement-related dates.

### Calendar Features

- Monthly calendar navigation.
- Previous and next month navigation.
- Date selection.
- Current-date highlighting.
- Event indicators.
- Upcoming dates.
- Agreement milestone visualization.

### Event Categories

| Indicator | Event |
|---|---|
| 🟢 Green | Agreement Date |
| 🟣 Purple | Settlement Date |
| ⚪ Grey | Other Deadline |

The calendar is intended to synchronize with the calculator's results rather than operate as a separate date calculation system.

### Data Handling

The calendar is designed to operate using frontend application state.

- No dedicated calendar backend.
- No database required.
- No cloud synchronization.
- No persistent storage of temporary agreement inputs.
- Calendar events can be regenerated from the calculator's current state.

Under the intended temporary-state behavior, refreshing the application clears entered information and generated events.

---

## Technology Stack

DATEWISENZ is built using a modern JavaScript and TypeScript frontend stack.

| Technology | Purpose |
|---|---|
| Next.js 16 | Application framework |
| React | Component-based UI |
| TypeScript | Type safety |
| Tailwind CSS | Styling and responsive layouts |
| JavaScript | Date calculation and application logic |
| Git & GitHub | Version control |

The project uses a modular component architecture to separate the calculator interface, agreement conditions, calculation results, and supporting UI elements.

---

## Project Structure

The following is the intended high-level organization. Exact filenames may differ from the current implementation.

```text
DATEWISENZ/
│
├── public/
│   └── assets/
│
├── src/
│   ├── app/
│   │   ├── layout.tsx
│   │   ├── page.tsx
│   │   └── globals.css
│   │
│   ├── components/
│   │   ├── calculator/
│   │   │   ├── CalculatorShell.tsx
│   │   │   ├── AgreementSection.tsx
│   │   │   ├── ConditionSelector.tsx
│   │   │   ├── PresetSelector.tsx
│   │   │   ├── SettlementSection.tsx
│   │   │   ├── ResultsPanel.tsx
│   │   │   ├── WorkingDaysLog.tsx
│   │   │   ├── DateResultCard.tsx
│   │   │   └── CalculatorActions.tsx
│   │   │
│   │   ├── calendar/
│   │   │   ├── CalendarPanel.tsx
│   │   │   ├── CalendarHeader.tsx
│   │   │   ├── CalendarGrid.tsx
│   │   │   ├── CalendarDay.tsx
│   │   │   ├── EventLegend.tsx
│   │   │   └── UpcomingDates.tsx
│   │   │
│   │   └── ui/
│   │
│   ├── lib/
│   │   ├── calculations/
│   │   ├── holidays/
│   │   ├── dates/
│   │   └── utils/
│   │
│   ├── data/
│   │   ├── conditions/
│   │   └── presets/
│   │
│   └── types/
│
├── package.json
├── tsconfig.json
├── next.config.ts
└── README.md
```

---

## Getting Started

### Prerequisites

Make sure you have the following installed:

- Node.js (LTS recommended)
- npm
- Git

### 1. Clone the Repository

```bash
git clone https://github.com/YOUR_USERNAME/DATEWISENZ.git
```

### 2. Navigate to the Project

```bash
cd DATEWISENZ
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Start the Development Server

```bash
npm run dev
```

Open your browser and navigate to:

```text
http://localhost:3000
```

### 5. Create a Production Build

```bash
npm run build
```

### 6. Run the Production Server

```bash
npm run start
```

---

## Application Workflow

A typical calculation workflow follows these steps:

1. Open DATEWISENZ.
2. Select Property or Business.
3. Enter the agreement date.
4. Enter relevant agreement information.
5. Select an appropriate quick preset or configure conditions.
6. Configure settlement requirements.
7. Run the calculation.
8. Review calculated dates and working-day breakdowns.
9. View important milestones on the calendar.

---

## Design Philosophy

DATEWISENZ follows a professional SaaS dashboard design approach.

The interface prioritizes clarity, readability, and efficient workflows.

### Design Principles

- Dark charcoal interface.
- Muted green accent palette.
- Minimal visual clutter.
- Clear information hierarchy.
- Consistent spacing and typography.
- Subtle borders and rounded surfaces.
- Responsive layouts.
- Meaningful visual indicators for important dates.

The goal is to make complex agreement calculations easier to understand and navigate.

---

## Privacy & Data Handling

DATEWISENZ is designed around a lightweight frontend architecture.

The calculator does not require a dedicated backend or database for its core date calculation functionality.

The intended temporary-state approach means:

- Agreement inputs remain in application memory.
- Calculated dates are generated locally.
- Calendar events are derived from calculator state.
- No database is needed for temporary calculations.
- Refreshing the page clears temporary application state.

No claim of complete application-wide privacy or security certification is implied. Any third-party hosting, analytics, or integrations should be assessed separately.

---

## Deployment

DATEWISENZ can be deployed using a Next.js-compatible hosting platform.

Potential deployment options include:

- Vercel
- Netlify
- Other compatible hosting providers

For static hosting, the Next.js export configuration and application features must be compatible with static deployment.

The project should be tested using a production build before deployment.

---

## Legal Disclaimer

DATEWISENZ is a date calculation and workflow assistance tool.

It is not a law firm, legal practitioner, or substitute for professional legal advice.

Although the application is designed to account for relevant New Zealand working-day conventions and agreement conditions, users should independently verify all calculated dates against the applicable agreement, legislation, and professional advice.

DATEWISENZ does not guarantee that every calculated date is legally correct for every transaction or circumstance.

Users remain responsible for confirming contractual deadlines and settlement dates.

---

## Project Goals

The long-term goal of DATEWISENZ is to provide a straightforward and reliable date calculation experience for New Zealand property and business agreement workflows.

Potential future improvements include:

- Expanded agreement templates.
- More configurable contractual conditions.
- Enhanced calendar interactions.
- Improved calculation explanations.
- Additional reporting capabilities.
- Accessibility improvements.
- Broader automated testing.

---

## Author

**Vedant Bajpai**

Developer & Creator of DATEWISENZ

Built with a focus on practical software engineering, date calculation workflows, and improving the usability of New Zealand agreement processes.

---

**DATEWISENZ 🇳🇿**

*Calculate. Track. Settle.*
