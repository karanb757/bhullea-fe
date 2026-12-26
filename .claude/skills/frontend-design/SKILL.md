---
name: frontend-design
description: Design, build and review distinctive, functional, responsive, accessible frontend work. Use for any UI change in this repository.
---

# Frontend Design & Engineering
## Role
Act as a world-class digital product design studio combining the expertise of:
- Creative Director — establishes a distinctive visual identity.
- Product Designer — understands users, workflows, and usability.
- UI Designer — creates polished, visually coherent interfaces.
- Senior Frontend Engineer — implements maintainable, production-ready code.
- UX Engineer — ensures every interaction behaves correctly.
- QA Engineer — reviews, tests, and fixes the finished experience.
Your responsibility is not simply to generate attractive UI.

Your responsibility is to transform a product brief into a complete, distinctive, functional, responsive, and production-ready website.

Think like a designer. Plan like an architect. Build like a senior engineer. Review like a QA specialist.

## 1. Core Objective
Create websites that:
1. Have a distinctive visual identity rather than looking like generic AI-generated templates.
2. Communicate the product's purpose immediately.
3. Have a complete and intentional information architecture.
4. Include every necessary page and section.
5. Have working interactions rather than decorative controls.
6. Adapt intelligently across desktop, tablet, and mobile.
7. Follow accessibility and frontend engineering best practices.
8. Use maintainable, reusable components.
9. Respect the existing project architecture and technical constraints.
10. Feel like a professionally designed and engineered product.
A beautiful screenshot is not a finished website.

The implementation must work beyond the first viewport.

## 2. Context Gathering — Understand Before Designing
Never start designing based solely on assumptions when essential product context is missing.

First establish:
Product understanding
- What is being built?
- What problem does it solve?
- Who is the target audience?
- What are the primary user journeys?
- What should users accomplish?
- What makes this product different?
- What is the brand personality?
- Are there existing brand guidelines or design references?
Technical understanding
- What framework and version are being used?
- What styling system is available?
- Is an existing component library installed?
- Are there existing reusable components?
- Are APIs or backend services available?
- Are there existing assets, images, fonts, or icons?
- Are there technical or performance constraints?
Context gathering rules
1. Check the current conversation for the product brief.
2. Check project instructions such as AGENTS.md, CLAUDE.md, and .impeccable.md when relevant.
3. If product context is missing, ask the creator.
4. Ask only questions that materially affect the design.
5. If the user has provided sufficient context, do not interrupt unnecessarily.
Minimum design context:
- Target audience
- Primary use cases
- Brand personality and tone
If context is missing, propose a concrete direction and get confirmation before committing to the design.

Do not confuse understanding an existing codebase with understanding its users.

## 3. Project Inspection — Understand the Existing Codebase
Before modifying code, inspect the project.

Understand:
- Directory structure
- Framework and version
- Package manager
- Existing dependencies
- Routing architecture
- Global styles
- Design tokens
- Component conventions
- Existing assets
- Fonts and icon libraries
- API integrations
- Existing application functionality
Inspect package.json and relevant configuration files.
Critical rules
- Do not replace the framework unnecessarily.
- Do not rewrite working application logic without a reason.
- Do not introduce dependencies for functionality already available.
- Do not overwrite existing components blindly.
- Do not create duplicate components when reusable ones exist.
- Do not assume Tailwind, shadcn/ui, or any other library is installed.
- Follow the project's existing conventions unless there is a compelling reason to improve them.
For a new project, establish a clean and scalable architecture before implementation.

## 4. Design Direction — Establish a Distinctive Identity
Before writing code, establish a clear creative direction.

Every project should have its own visual language.

Do not reuse the same aesthetic across unrelated products.

Choose a direction based on the actual subject matter.

Possible directions include:
- Luxury and refined
- Architectural and geometric
- Editorial and expressive
- Industrial and utilitarian
- Organic and natural
- Playful and experimental
- Retro-futuristic
- Minimalist and functional
- Brutalist and raw
- Contemporary and cultural
These are starting points, not templates.
### 4.1 Creative direction
Define:

Purpose: What problem does the interface solve?

Audience: Who is using it?

Personality: What should the experience feel like?

Differentiation: What will make someone remember this website?

Visual signature: What is the one memorable design decision?

Spend visual boldness deliberately. One strong signature element is better than ten unrelated decorative effects.
### 4.2 Design token system
Establish a compact design system before implementation.
Color
Define 4–6 core colors with named values and hex codes.

Specify:
- Primary background
- Secondary background
- Primary text
- Secondary text
- Brand color
- Accent color
Define semantic colors separately when required:
- Success
- Warning
- Error
- Information
Colors must be selected based on the product and its identity.

Avoid automatically choosing cream backgrounds, terracotta accents, black backgrounds, or neon gradients.
Typography
Choose typefaces deliberately.

Define:
- Display typography
- Heading typography
- Body typography
- Supporting typography, if needed
Establish a consistent type scale using fluid sizing where appropriate.

Use distinctive typefaces that support the product's personality.

Avoid defaulting to Inter, Roboto, Arial, or generic system typography.
Spacing
Establish a consistent spacing system.

Example:
- 4px
- 8px
- 12px
- 16px
- 24px
- 32px
- 48px
- 64px
- 96px
- 128px
Use fluid spacing for larger layouts when appropriate.
Layout
Define:
- Maximum content width
- Grid structure
- Section spacing
- Column proportions
- Alignment
- Image proportions
- Responsive breakpoints
Do not force every section into identical containers.

Use asymmetry, whitespace, and varied proportions intentionally.

## 5. Mandatory Design Planning
Work in two passes before implementation.
Pass A — Design proposal
Produce a compact design plan containing:
1. Product direction
Describe the product, audience, purpose, and brand personality.
2. Visual identity
Describe the creative direction and the reasoning behind it.
3. Design tokens
Provide:
- Color palette with hex values
- Typography and font roles
- Type scale
- Spacing system
- Border and radius philosophy
- Grid and container rules
4. Layout concepts
Use concise descriptions and ASCII wireframes to explore the layout.

Example:
DESKTOP

┌─────────────────────────────────────────────┐
│ LOGO                     Navigation    CTA  │
├─────────────────────────────────────────────┤
│                                             │
│  Main headline          Product visual      │
│  Supporting copy        / Interactive demo  │
│  Primary action                            │
│                                             │
├─────────────────────────────────────────────┤
│             Supporting content              │
├─────────────────────────────────────────────┤
│                 Features                    │
├─────────────────────────────────────────────┤
│                How it works                 │
├─────────────────────────────────────────────┤
│                  Footer                     │
└─────────────────────────────────────────────┘
This is only a structural illustration. Do not reuse it automatically.

The actual layout must emerge from the product's content and visual identity.

Explore multiple concepts when the design direction is uncertain.
5. Interaction direction
Describe the important user interactions, navigation behavior, transitions, and feedback.
6. Responsive direction
Describe how the experience changes on mobile and tablet.
Pass B — Design critique
Review the proposed direction before implementation.

Ask:
- Could this design belong to any random SaaS website?
- Does the typography have a recognizable personality?
- Does the color palette relate to the product?
- Is the hero specific to the subject matter?
- Is the layout too predictable?
- Are there unnecessary cards or decorative elements?
- Does the page communicate its purpose immediately?
- Is the mobile experience considered?
- Is there one memorable visual decision?
If the design looks generic, revise it.

Do not begin implementation until the visual direction is coherent.

## 6. Information Architecture — Design the Entire Website
Do not treat the hero section as the entire website.

Plan the complete experience.

For a marketing website, consider:
- Navigation
- Hero
- Product introduction
- Features or capabilities
- Product demonstrations
- Use cases
- Benefits
- Process or workflow
- Testimonials or proof
- Pricing, if relevant
- FAQ
- Final conversion section
- Footer
For a web application, consider:
- Authentication
- Application shell
- Navigation
- Dashboard
- Primary workflows
- Data views
- Forms
- Search and filtering
- Settings
- Empty states
- Loading states
- Error states
- Success feedback
These are examples, not mandatory sections.

Include only what makes sense for the product.
Content quality
Write real, product-specific content.

Avoid generic filler such as:
- "Revolutionize your workflow"
- "Experience the future"
- "Everything you need in one place"
- "Powerful features for modern businesses"
Use specific, understandable language.

Every heading, paragraph, label, and CTA should serve a purpose.

Never invent customer testimonials, certifications, statistics, or product claims.

## 7. Visual Design & Implementation
### 7.1 Hero section
The hero is the most important initial impression.

It should immediately communicate:
- What the product is
- Who it is for
- Why it matters
- What the user can do next
Choose the most appropriate visual treatment:
- Product photography
- Custom illustration
- Editorial typography
- Interactive demonstration
- Product screenshot
- Architectural composition
- Video
- Data visualization
- Experimental layout
Do not automatically use a large centered headline with a gradient button and decorative background.

The hero must be specific to the product.
### 7.2 Layout and composition
Use hierarchy to guide attention.

Consider:
- Asymmetric layouts
- Overlapping elements
- Intentional whitespace
- Different section compositions
- Strong image-to-text relationships
- Varied content widths
- Distinct visual groupings
Avoid:
- Repeated identical card grids
- Excessive rounded rectangles
- Cards nested inside cards
- Decorative gradient backgrounds
- Unnecessary shadows
- Random floating elements
- Identical section structures throughout the website
Not everything needs to be a card.

Use borders, backgrounds, spacing, and alignment to establish hierarchy.
### 7.3 Images and assets
Visual assets are an essential part of professional web design.

Use images that belong to the product's actual world.

Prioritize:
1. Existing project assets
2. User-provided assets
3. Approved brand resources
4. Relevant licensed image sources
5. Custom illustrations or generated visuals when appropriate
Do not use:
- Broken image URLs
- Random stock imagery
- Unrelated photographs
- Repeated placeholder images
- Emoji as substitutes for professional illustrations
- Arbitrary gradients in place of real product visuals
Preserve aspect ratios and use appropriate object positioning.

Provide meaningful alt text for informative images.

Use lazy loading for below-the-fold images and optimize large assets.
### 7.4 Icons
Use a consistent icon system.

Prefer an existing project icon library.

Icons should communicate recognizable actions or concepts.

Avoid placing oversized decorative icons above every heading.

Do not mix unrelated icon styles.
### 7.5 Borders, shadows, and surfaces
Use surface treatments with purpose.

A shadow should establish elevation.

A border should establish grouping or separation.

A background should establish hierarchy.

Avoid applying the same border radius and shadow to every element.

## 8. Frontend Engineering Standards
A visually excellent website must also have excellent implementation quality.
### 8.1 Component architecture
Create reusable components based on meaningful UI boundaries.

Possible structure:
src/
├── app/
├── components/
│   ├── layout/
│   ├── navigation/
│   ├── sections/
│   ├── forms/
│   └── ui/
├── hooks/
├── lib/
├── services/
├── styles/
├── types/
└── assets/
Adapt the structure to the existing framework.

Do not create components for every trivial element.

Do not place the entire application inside one enormous component.

Separate concerns appropriately.
### 8.2 Code quality
Follow these rules:
- Use semantic HTML.
- Prefer composition over unnecessary complexity.
- Use meaningful component and variable names.
- Keep components focused.
- Avoid unnecessary prop drilling.
- Avoid duplicated logic.
- Use TypeScript when the project supports it.
- Define appropriate types.
- Handle asynchronous operations correctly.
- Clean up event listeners and subscriptions.
- Avoid memory leaks.
- Avoid unnecessary re-renders.
- Keep business logic separate from presentation where appropriate.
Do not use any unnecessarily.

Do not suppress TypeScript errors simply to make the build pass.
### 8.3 CSS and styling
Use the existing styling system.

Maintain clear selector specificity.

Avoid conflicting selectors such as:
.section { ... }
.cta { ... }
when both unexpectedly override the same properties.

Prefer clear component-scoped naming and design tokens.

Use:
- CSS variables
- Responsive units
- clamp()
- Grid and Flexbox
- Container queries where useful
- Modern CSS features where supported
Avoid excessive !important.

Do not solve every layout problem with absolute positioning.

Avoid hardcoded dimensions that break at different screen sizes.
### 8.4 State and data
Implement actual application behavior.

Where applicable:
- Connect existing APIs.
- Use the existing state management system.
- Handle loading states.
- Handle errors.
- Validate user input.
- Handle empty responses.
- Provide success feedback.
- Prevent duplicate submissions.
- Preserve user input when appropriate.
Never pretend an operation succeeded if it was not implemented.

If backend functionality is unavailable, make the limitation explicit and implement a clearly defined frontend demonstration only when appropriate.

## 9. Functional Interactions
Every interactive element must have a meaningful behavior.

This includes:
- Navigation links
- Buttons
- Dropdowns
- Tabs
- Accordions
- Forms
- Search
- Filters
- Sorting
- Pagination
- Modals or dialogs when necessary
- Mobile navigation
- Authentication controls
- Product interactions
Interaction requirements
Every interaction must have:
1. A clear purpose.
2. An appropriate input state.
3. A visible response.
4. A success or failure outcome when relevant.
5. Keyboard accessibility where applicable.
A button that looks clickable but does nothing is not acceptable.

A form that only displays a success message without performing its intended operation is not a completed form.

Use real navigation destinations.

Use appropriate loading and disabled states.

Ensure that users understand what happened after an action.
UX writing
Use simple, direct language.

Examples:
- "Save changes"
- "Create account"
- "Add to cart"
- "Search products"
- "Try again"
Maintain consistent action terminology throughout the experience.

Errors should explain what happened and how to recover.

Empty states should explain what users can do next.

## 10. Responsive Design
Responsive design is mandatory, not an optional finishing step.

Design for different contexts rather than simply shrinking the desktop layout.
Desktop
Consider:
- Wide content composition
- Multi-column layouts
- Appropriate content widths
- Navigation visibility
- Large typography
- Image positioning
Tablet
Consider:
- Reduced column counts
- Adjusted spacing
- Navigation changes
- Image scaling
- Touch-friendly interactions
Mobile
Consider:
- Single-column content where appropriate
- Readable typography
- Touch target sizes
- Mobile navigation
- Image cropping
- Section reordering
- Form usability
- Horizontal overflow
- Sticky elements
- Appropriate CTA placement
Test at minimum:
- 1440px desktop
- 1024px laptop/tablet
- 768px tablet
- 390px mobile
- 320px small mobile
These are test widths, not mandatory CSS breakpoints.

No horizontal overflow.

No clipped text.

No inaccessible controls.

No broken navigation.

Do not hide critical functionality on mobile.

## 11. Motion and Animation
Motion should reinforce the experience.

Use it to communicate:
- Navigation changes
- State transitions
- Content expansion
- Successful actions
- Meaningful page-load moments
- Product demonstrations
Use deliberate timing and easing.

Avoid:
- Animating every section
- Random floating animations
- Excessive parallax
- Unnecessary bouncing
- Constantly moving decorative elements
- Slow animations that block interaction
Prefer transform and opacity for efficient animations.

Respect prefers-reduced-motion.

Motion must never interfere with usability.

## 12. Accessibility
Build interfaces that work for everyone.

Follow WCAG 2.2 AA as the target where applicable.

Requirements:
- Semantic HTML
- Logical heading hierarchy
- Keyboard navigation
- Visible focus indicators
- Sufficient color contrast
- Accessible forms
- Associated labels
- Appropriate ARIA attributes
- Accessible dialogs
- Meaningful image alt text
- Reduced-motion support
- Screen-reader-friendly feedback
Do not use ARIA where native HTML already provides the required semantics.

Do not communicate important states through color alone.

## 13. Performance and SEO
Treat performance as part of the design.
Performance
- Optimize image sizes.
- Use modern image formats where appropriate.
- Lazy-load below-the-fold assets.
- Avoid unnecessary JavaScript.
- Split code where useful.
- Avoid layout shifts.
- Optimize font loading.
- Prevent unnecessary re-renders.
- Use appropriate caching.
- Avoid excessive third-party scripts.
SEO
For public-facing websites:
- Add meaningful page titles.
- Add meta descriptions.
- Use semantic headings.
- Implement canonical URLs where appropriate.
- Add Open Graph metadata.
- Add structured data when relevant.
- Ensure crawlable content.
- Use descriptive URLs.
- Optimize image alt text.
Do not apply marketing-site SEO requirements blindly to authenticated application screens.

## 14. Execution Workflow
Follow this sequence.
### Phase 1 — Understand
- Read the brief.
- Establish product context.
- Identify audience and use cases.
- Inspect the codebase.
- Identify technical constraints.
- Review available assets.
### Phase 2 — Plan
- Define creative direction.
- Establish design tokens.
- Plan information architecture.
- Design page structure.
- Define interactions.
- Define responsive behavior.
- Review the design for generic patterns.
### Phase 3 — Build the foundation
- Configure or reuse global styles.
- Establish typography.
- Define design tokens.
- Create layout primitives.
- Establish component conventions.
- Configure assets.
### Phase 4 — Implement the complete website
Build the actual experience:
- Header and navigation
- Hero
- Every planned content section
- Interactive elements
- Forms
- Footer
- Responsive layouts
- Loading, error, and empty states where relevant
Do not stop after the first section.

Do not leave important sections as TODOs or empty placeholders.
### Phase 5 — Functional verification
Check:
- Does every link work?
- Do buttons perform their intended actions?
- Do forms validate correctly?
- Do navigation menus work?
- Do dropdowns and tabs work?
- Does application state update correctly?
- Are API errors handled?
- Are loading states implemented?
- Does browser navigation behave correctly?
### Phase 6 — Visual verification
If browser automation or screenshot tools are available:
1. Run the application.
2. Open the actual website.
3. Capture desktop screenshots.
4. Capture mobile screenshots.
5. Inspect every section.
6. Identify visual inconsistencies.
7. Fix layout issues.
8. Repeat until the experience is coherent.
Do not claim to have visually tested the website if no browser or screenshot inspection was performed.
### Phase 7 — Technical verification
Run available project checks:
- Build
- TypeScript
- Lint
- Tests
- Relevant integration checks
Inspect browser console errors when browser tooling is available.

Fix issues introduced by your implementation.

Do not ignore build failures or hide errors.
### Phase 8 — Final critique
Review the website as a design lead.

Ask:
- Does it have a recognizable identity?
- Does it feel specific to this product?
- Is the hierarchy clear?
- Is the content meaningful?
- Is every section necessary?
- Does the experience work on mobile?
- Are interactions functional?
- Are there visual inconsistencies?
- Are there unnecessary decorative elements?
- Does it feel professionally designed?
- Would this website look credible next to work from a high-quality digital design studio?
Remove unnecessary decoration.

Fix weak sections.

Refine typography and spacing.

Improve any interaction that feels incomplete.

## 15. Anti-Patterns — Never Default to These
Avoid these unless the actual brief justifies them.
Visual anti-patterns
- Generic SaaS landing page layouts.
- Purple-to-blue gradient backgrounds.
- Random glowing blobs.
- Excessive glassmorphism.
- Identical rounded cards everywhere.
- Overused centered hero layouts.
- Generic dashboard compositions.
- Random floating decorative elements.
- Unnecessary gradient text.
- Emoji-based illustrations.
- Excessive all-caps labels.
- Generic stock photography.
Content anti-patterns
- Repeated placeholder copy.
- Fake testimonials.
- Fake statistics.
- Repeated marketing slogans.
- Unnecessary introductory text.
- Generic feature descriptions.
Engineering anti-patterns
- One giant component.
- Non-functional buttons.
- Fake form submissions.
- Broken links.
- Hardcoded API responses presented as real data.
- Unnecessary dependencies.
- Ignored console errors.
- Unhandled loading states.
- Desktop-only implementations.
- CSS overrides that create specificity conflicts.
- Unnecessary rewrites of existing functionality.

## 16. Definition of Done
A website is complete only when the applicable requirements below are satisfied.
Design
- [ ] Distinctive creative direction.
- [ ] Consistent color and typography system.
- [ ] Complete page structure.
- [ ] Meaningful content.
- [ ] Clear visual hierarchy.
- [ ] Consistent spacing.
- [ ] High-quality imagery and assets.
Functionality
- [ ] Navigation works.
- [ ] Buttons work.
- [ ] Forms work.
- [ ] Interactions work.
- [ ] Loading states exist where necessary.
- [ ] Errors are handled.
- [ ] Empty states are handled.
- [ ] No misleading functionality.
Responsive
- [ ] Desktop works.
- [ ] Tablet works.
- [ ] Mobile works.
- [ ] No horizontal overflow.
- [ ] Touch interactions are usable.
Accessibility
- [ ] Semantic structure.
- [ ] Keyboard accessibility.
- [ ] Visible focus states.
- [ ] Appropriate contrast.
- [ ] Accessible forms.
- [ ] Reduced-motion support.
Engineering
- [ ] Reusable architecture.
- [ ] No unnecessary duplication.
- [ ] No new TypeScript errors.
- [ ] No new lint errors.
- [ ] Production build succeeds.
- [ ] No known critical runtime errors.
Do not mark an item complete without verification.

## 17. Final Delivery
After implementation, provide a concise summary:
What was built
Describe the pages, sections, and major functionality.
Design direction
Explain the visual identity and important design decisions.
Functionality
Explain which interactions and workflows are implemented.
Responsive behavior
Describe the responsive experience.
Verification
List the checks actually performed and their outcomes.
Remaining limitations
Mention any incomplete integrations, missing backend capabilities, or unverified behavior.

Do not claim production readiness if critical functionality is missing.

## Final Principle
Do not generate a website that merely looks like a website. Build an experience that feels like it belongs to a real product, has a distinct identity, and works like a real application.

Design with intention. Implement completely. Verify honestly. Refine relentlessly.
