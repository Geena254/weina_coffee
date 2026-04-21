# Coffee Company Website Plan

Build a responsive, multi-page React application for a premium coffee brand with interactive process visualizations.

## 1. Technical Architecture
- **Framework**: React 19 + Vite
- **Styling**: Tailwind CSS (Earth-toned palette: Browns, Tans, Cream)
- **Icons**: Lucide React
- **Animations**: Framer Motion (for timelines and step-by-step processes)
- **UI Components**: Shadcn UI (Card, Button, Tabs, NavigationMenu, etc.)
- **Routing**: React Router (simulated or actual if needed, but since it's a single response, I'll use a simple state-based router or conditional rendering for 'pages')

## 2. Page Structure
- **Navbar**: Sticky, transparent-to-solid on scroll, mobile-responsive hamburger menu.
- **Home**:
  - Hero Section: Large high-quality coffee image + CTA.
  - Quick About: Brand's mission.
  - Featured Products: Cards showing bestsellers.
- **Process (The Journey)**:
  - **Coffee Generation Process**: Animated vertical/horizontal timeline (Seed -> Farm -> Roast -> Bag).
  - **Coffee Making Process**: Interactive step-by-step UI (Grind -> Brew -> Pour -> Enjoy) with CSS animations or Framer Motion.
- **Menu**: Grid of coffee drinks with descriptions and prices.
- **Contact**: Clean form for inquiries.

## 3. Key Components
- `InteractiveTimeline.tsx`: For the 'Generation' process.
- `BrewingSteps.tsx`: For the 'Making' process.
- `ProductCard.tsx`: Reusable card for menu/featured items.
- `ResponsiveNav.tsx`: Navigation with mobile support.

## 4. Visual Style
- **Typography**: Serif (Playfair Display) for headings, Sans-serif (Inter) for body.
- **Colors**:
  - Primary: #4B3621 (Deep Brown)
  - Secondary: #8B4513 (Saddle Brown)
  - Accent: #D2B48C (Tan)
  - Background: #FAF9F6 (Off-white)
- **Imagery**: Soft-focus cafe shots, detailed bean close-ups, steam animations.

## 5. Implementation Steps
1. Generate coffee-related images.
2. Setup `tailwind.config.ts` (if needed, or use inline styles/vars).
3. Create core UI components.
4. Implement the 'Process' interactive sections.
5. Build the main layout and page navigation.
6. Add final animations and polish.
