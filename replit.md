# Overview

SparkBubble is a premium digital design agency portfolio website that showcases the company's work, team, and services. The site emphasizes ultra-minimalist design principles inspired by companies like Apple, Google, and Stripe, focusing on clean aesthetics, generous white space, and sophisticated typography. The portfolio is built as a multi-page static website featuring sections for home, about, work, and contact pages.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture

The application follows a traditional multi-page architecture using vanilla HTML, CSS, and JavaScript without any frameworks or build tools. This approach prioritizes simplicity, fast loading times, and minimal dependencies.

**Key architectural decisions:**
- **Static HTML Structure**: Each page is a separate HTML file (index.html, about.html, work.html, contact.html) for simplicity and SEO optimization
- **Modular CSS Organization**: CSS is split into three focused files - reset.css for normalization, main.css for core styles, and animations.css for motion effects
- **Progressive Enhancement**: JavaScript is used to enhance the user experience with features like mobile navigation, scroll animations, and form handling
- **CSS Custom Properties**: Centralized design tokens using CSS variables for colors, typography, spacing, and breakpoints
- **Mobile-First Responsive Design**: Responsive layouts using CSS Grid and Flexbox with mobile menu overlay for smaller screens

## Design System

The architecture implements a strict design system based on minimalist principles:
- **Color Palette**: Limited to 5 core colors with white dominating 80% of the interface
- **Typography System**: Uses system fonts (-apple-system, SF Pro) for optimal performance and native feel
- **Component Architecture**: Reusable CSS classes for buttons, cards, navigation, and layout containers
- **Animation Framework**: Intersection Observer API for scroll-triggered fade-in animations with performance optimization

## Performance Optimizations

- **Critical CSS Inlining**: Essential styles are inlined in the HTML head for faster initial paint
- **Lazy Loading**: Images and non-critical content load progressively as users scroll
- **Minimal JavaScript**: Vanilla JS with class-based organization for better maintainability
- **Backdrop Filters**: Modern CSS effects for translucent navigation headers

## Accessibility & UX

- **Semantic HTML**: Proper heading hierarchy and ARIA labels for screen readers
- **Keyboard Navigation**: Full keyboard support for mobile menu and interactive elements
- **Smooth Scrolling**: Enhanced navigation experience with CSS and JavaScript scroll behavior
- **Form Handling**: Contact form with client-side validation and user feedback

# External Dependencies

**None** - The project is built entirely with vanilla web technologies to maintain simplicity and avoid external dependencies. All fonts use system font stacks, and all functionality is implemented with native browser APIs including:

- **Intersection Observer API** for scroll animations
- **CSS Grid and Flexbox** for layout
- **CSS Custom Properties** for theming
- **Form API** for contact form handling
- **LocalStorage API** for potential user preferences (referenced in JavaScript structure)

The architecture deliberately avoids frameworks, build tools, CDNs, or external libraries to maintain fast loading times and reduce complexity.