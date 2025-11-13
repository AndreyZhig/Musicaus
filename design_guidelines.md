# Design Guidelines: Music Guessing Game (HITSTER-Inspired)

## Design Approach

**Reference-Based Approach** drawing from:
- HITSTER's vibrant card-based aesthetic and party game energy
- Spotify's music-focused UI patterns (playback controls, track displays)
- Kahoot's multiplayer engagement mechanics (turn indicators, scoreboards)
- Russian market preferences: bold visual hierarchy, clear Cyrillic typography, energetic layouts

**Core Principle**: Create an instantly understandable, energetic party game experience that works flawlessly on mobile devices held by multiple players.

## Typography

**Font Selection**: 
- Primary: Montserrat (bold, geometric, works well with Cyrillic) via Google Fonts
- Supporting: Inter (clean UI text, excellent Cyrillic support)

**Type Scale**:
- Game Title/Headers: text-4xl to text-6xl, font-bold
- Player Names/Turn Indicators: text-2xl to text-3xl, font-semibold
- Input Labels: text-lg, font-medium
- Scores/Points: text-xl to text-2xl, font-bold
- Body/Instructions: text-base, font-normal

## Layout System

**Spacing Primitives**: Use Tailwind units of 3, 4, 6, and 8
- Component padding: p-4, p-6
- Section spacing: space-y-6, gap-4
- Card margins: m-3, m-4
- Touch targets: min-h-12 for all buttons/inputs

**Grid Structure**:
- Mobile-first: Single column (w-full)
- Container: max-w-2xl mx-auto px-4
- Card layouts: Centered, full-width approach
- Scoreboard: Grid with responsive columns (grid-cols-2 to grid-cols-4)

## Component Library

### Core Game Components

**1. Song Card (Central Element)**
- Large rounded card (rounded-3xl) with generous padding (p-8)
- Track artwork placeholder (aspect-square, rounded-2xl)
- Song metadata display area below artwork
- Audio waveform visual indicator during playback
- Revealed information section (year/title/artist after guess)

**2. Audio Player Controls**
- Large, centered play/pause button (w-16 h-16 minimum)
- Progress bar showing clip duration (0-30 seconds)
- Volume control (mobile-friendly slider)
- Replay button for current round

**3. Input Fields (Three-Field System)**
- Year input: Numeric keypad-optimized, 4-digit (type="number")
- Title input: Text field with autocomplete suggestions
- Artist input: Text field with autocomplete suggestions
- All inputs: Large touch targets (h-14), rounded-xl borders
- Floating labels pattern for Russian text
- Submit button: Full-width, prominent (h-14, rounded-xl, font-bold)

**4. Player Management**
- Player name entry modal on game start
- Current turn indicator: Oversized banner component (p-6, rounded-2xl)
- Player avatar/initial display (circular, w-12 h-12)
- Turn rotation animation between players

**5. Scoreboard**
- Persistent top header showing all players
- Score display: Player name + point total
- Visual highlighting for current player
- Accuracy feedback (proximity to correct year)
- Expandable detailed history

**6. Voting Interface**
- Simultaneous voting cards for all players
- Individual year input zones
- "Submit Vote" button per player
- Results reveal animation showing all guesses + correct answer
- Closest guess highlighting

**7. Game Controls**
- Start Game button (hero CTA)
- Next Round transition button
- Skip/Pass turn button
- End Game/View Results button

## Navigation & Game Flow

**Screen Sequence**:
1. **Welcome Screen**: Game title, "Start Game" CTA, player setup
2. **Player Setup**: Add 2-8 players, random turn order selection
3. **Game Screen**: Song card + audio controls + input fields + scoreboard
4. **Round Results**: Reveal answer, show all player guesses, update scores
5. **Final Results**: Leaderboard, winner celebration, play again option

**Layout Pattern**: Full-screen stages with smooth transitions, no persistent navigation (game is self-contained)

## Animations

**Use Sparingly**:
- Turn transition: Gentle fade + slide between players (300ms)
- Score update: Number counting animation (500ms)
- Correct answer reveal: Card flip animation (400ms)
- Winner celebration: Confetti burst (one-time, end of game)

**Avoid**: Continuous animations, parallax, scroll-triggered effects

## Mobile Optimization

**Critical Constraints**:
- All text inputs: font-size 16px minimum (prevents iOS zoom)
- Touch targets: 44px minimum (h-12 or larger)
- Bottom navigation: Account for safe area insets
- Horizontal viewport: Single column, no side-by-side layouts
- Audio controls: Bottom-anchored for thumb reach

**Responsive Breakpoints**:
- Mobile (base): Full-width components, stacked layout
- Tablet (md:): Slightly wider containers, larger typography
- Desktop (lg:): Max-width container (max-w-2xl), comfortable spacing

## Russian Language Considerations

- All UI text in Russian (Cyrillic)
- Input placeholders: "Год" (Year), "Название песни" (Song Title), "Исполнитель" (Artist)
- Button text: "Играть", "Следующий раунд", "Пропустить"
- Ensure adequate letter-spacing for Cyrillic readability
- Cultural appropriateness: Use familiar Russian music references in examples

## Images

**Hero Section**: Large decorative illustration of vinyl records, musical notes, and stylized headphones (abstract, energetic composition)
- Placement: Welcome screen background, subtle overlay
- Style: Vibrant, geometric, music-themed iconography
- Treatment: Soft gradient overlay to ensure text readability

**Song Cards**: Album artwork placeholders (square format)
- Displayed during gameplay
- Default: Music note icon on gradient background when no artwork available

## Accessibility

- High contrast text (WCAG AA minimum)
- Focus indicators on all interactive elements (outline-2 outline-offset-2)
- Aria labels for audio controls in Russian
- Keyboard navigation support for all inputs
- Screen reader announcements for turn changes and score updates