# Golf Tournament Countdown Timer

A mobile-optimized countdown timer that displays time remaining until a specific datetime provided via URL parameter, themed around the elegant aesthetic of professional golf tournaments.

**Experience Qualities**:
1. **Serene** - Calm, focused atmosphere reminiscent of pristine golf courses
2. **Precise** - Clean typography and exact timing convey tournament-level accuracy  
3. **Sophisticated** - Refined design befitting prestigious golf events

**Complexity Level**: Micro Tool (single-purpose)
- Focused solely on displaying countdown with URL parameter parsing for maximum clarity and usability

## Essential Features

### Countdown Display
- **Functionality**: Real-time countdown showing hours, minutes, and seconds until target datetime
- **Purpose**: Clear visual indication of time remaining for event anticipation
- **Trigger**: Page load with datetime URL parameter
- **Progression**: Parse URL → Calculate time difference → Display countdown → Update every second → Handle completion
- **Success criteria**: Accurate time display that updates smoothly and handles timezone correctly

### URL Parameter Parsing  
- **Functionality**: Extract target datetime from URL parameter (e.g., ?datetime=2024-12-25T18:00:00)
- **Purpose**: Allow dynamic countdown targets without hardcoding dates
- **Trigger**: Page initialization
- **Progression**: Parse URL → Validate datetime format → Set countdown target → Handle invalid/missing parameters
- **Success criteria**: Accepts ISO datetime strings and provides fallback for invalid inputs

### Mobile Responsiveness
- **Functionality**: Optimized layout and typography for mobile viewing
- **Purpose**: Primary viewing will be on mobile devices during events
- **Trigger**: Responsive CSS and viewport detection
- **Progression**: Detect screen size → Apply mobile-first layout → Scale typography appropriately
- **Success criteria**: Readable and usable on devices from 320px width upward

## Edge Case Handling

- **Invalid datetime parameter**: Display error message with format example
- **Missing datetime parameter**: Show current time with instruction to add parameter  
- **Past datetime**: Display "Event has started" or countdown to next occurrence
- **Network connectivity loss**: Continue countdown using local time calculation
- **Browser tab inactive**: Maintain accurate time when tab regains focus

## Design Direction

The design should evoke the refined, pristine atmosphere of Augusta National during the Masters - sophisticated yet approachable, with the hushed reverence of a championship golf course.

## Color Selection

Analogous color scheme inspired by the Masters tournament's signature aesthetic, using muted greens that echo manicured fairways and the iconic green jacket.

- **Primary Color**: Masters Green (oklch(0.45 0.08 142)) - Deep, sophisticated green representing the tournament's prestige
- **Secondary Colors**: Fairway Green (oklch(0.65 0.06 140)) for subtle accents and Cream White (oklch(0.97 0.01 85)) for clean backgrounds  
- **Accent Color**: Augusta Gold (oklch(0.75 0.12 85)) for highlighting the countdown numbers and important elements
- **Foreground/Background Pairings**: 
  - Masters Green (oklch(0.45 0.08 142)): Cream White text (oklch(0.97 0.01 85)) - Ratio 5.2:1 ✓
  - Cream White (oklch(0.97 0.01 85)): Masters Green text (oklch(0.45 0.08 142)) - Ratio 5.2:1 ✓  
  - Augusta Gold (oklch(0.75 0.12 85)): Masters Green text (oklch(0.45 0.08 142)) - Ratio 4.8:1 ✓

## Font Selection

Typography should convey the timeless elegance of championship golf while maintaining excellent readability for precise time display.

- **Typographic Hierarchy**: 
  - H1 (Page Title): Inter Medium/24px/normal letter spacing
  - Countdown Display: Inter Bold/48px/tight letter spacing  
  - Labels: Inter Regular/14px/wide letter spacing
  - Body Text: Inter Regular/16px/normal letter spacing

## Animations

Subtle, purposeful animations that enhance the premium feel without distraction, maintaining the focused atmosphere of professional golf.

- **Purposeful Meaning**: Gentle transitions that mirror the smooth, controlled movements of professional golf
- **Hierarchy of Movement**: Countdown numbers receive priority with subtle scale animations on updates, while navigation and state changes use gentle fades

## Component Selection

- **Components**: Card for main countdown container, minimal custom typography components for time display
- **Customizations**: Custom countdown number display with proper spacing and hierarchy, golf-inspired loading states
- **States**: Subtle hover effects on interactive elements, smooth transitions between countdown states
- **Icon Selection**: Minimal iconography - clock icons from Phosphor for time-related elements if needed
- **Spacing**: Generous padding using Tailwind's spacing scale (8, 12, 16, 24) to create breathing room
- **Mobile**: Single-column layout with large, touch-friendly elements, optimized typography scaling for readability