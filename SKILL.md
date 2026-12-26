---
name: design-system-tanishq-shop-the-best-gold-and-diamond-jewellery
description: Creates implementation-ready design-system guidance with tokens, component behavior, and accessibility standards. Use when creating or updating UI rules, component specifications, or design-system documentation.
---

<!-- TYPEUI_SH_MANAGED_START -->

# Tanishq – Shop the best gold and diamond jewellery designs from India’s favorite online jewellery store

## Mission
Deliver implementation-ready design-system guidance for Tanishq – Shop the best gold and diamond jewellery designs from India’s favorite online jewellery store that can be applied consistently across dashboard web app interfaces.

## Brand
- Product/brand: Tanishq – Shop the best gold and diamond jewellery designs from India’s favorite online jewellery store
- URL: https://www.tanishq.co.in/?_gl=1*1a73o9w*_up*MQ..*_gs*MQ..&gclid=Cj0KCQiA6L3ZBhD_ARIsAPN7R79zMbzGNH65RPLGOdB3XVVm7-oQSiTMRlHI5s7E-Z8lIaq_EOVpe-MaAvggEALw_wcB
- Audience: authenticated users and operators
- Product surface: dashboard web app

## Style Foundations
- Visual style: structured, accessible, implementation-first
- Main font style: `font.family.primary=nunito_sansregular`, `font.family.stack=nunito_sansregular`, `font.size.base=16px`, `font.weight.base=400`, `font.lineHeight.base=24px`
- Typography scale: `font.size.xs=13.01px`, `font.size.sm=14px`, `font.size.md=14.4px`, `font.size.lg=16px`, `font.size.xl=18px`, `font.size.2xl=20px`, `font.size.3xl=22px`, `font.size.4xl=24px`
- Color palette: `color.surface.base=#000000`, `color.text.secondary=#222222`, `color.text.tertiary=#ffffff`, `color.text.inverse=#56544e`, `color.surface.raised=#832729`, `color.surface.strong=#300708`
- Spacing scale: `space.1=2px`, `space.2=4px`, `space.3=5px`, `space.4=6px`, `space.5=8px`, `space.6=10px`, `space.7=11px`, `space.8=12px`
- Radius/shadow/motion tokens: `radius.xs=2px`, `radius.sm=12px`, `radius.md=30px`, `radius.lg=50px`, `radius.xl=70px`, `radius.2xl=108px` | `shadow.1=rgba(99, 99, 99, 0.63) 0px 27px 22px -19px`, `shadow.2=rgba(0, 0, 0, 0.2) 0px 0px 18px 0px` | `motion.duration.instant=150ms`, `motion.duration.fast=300ms`, `motion.duration.normal=400ms`

## Accessibility
- Target: WCAG 2.2 AA
- Keyboard-first interactions required.
- Focus-visible rules required.
- Contrast constraints required.

## Writing Tone
concise, confident, implementation-focused

## Rules: Do
- Use semantic tokens, not raw hex values in component guidance.
- Every component must define required states: default, hover, focus-visible, active, disabled, loading, error.
- Responsive behavior and edge-case handling should be specified for every component family.
- Accessibility acceptance criteria must be testable in implementation.

## Rules: Don't
- Do not allow low-contrast text or hidden focus indicators.
- Do not introduce one-off spacing or typography exceptions.
- Do not use ambiguous labels or non-descriptive actions.

## Guideline Authoring Workflow
1. Restate design intent in one sentence.
2. Define foundations and tokens.
3. Define component anatomy, variants, and interactions.
4. Add accessibility acceptance criteria.
5. Add anti-patterns and migration notes.
6. End with QA checklist.

## Required Output Structure
- Context and goals
- Design tokens and foundations
- Component-level rules (anatomy, variants, states, responsive behavior)
- Accessibility requirements and testable acceptance criteria
- Content and tone standards with examples
- Anti-patterns and prohibited implementations
- QA checklist

## Component Rule Expectations
- Include keyboard, pointer, and touch behavior.
- Include spacing and typography token requirements.
- Include long-content, overflow, and empty-state handling.

## Quality Gates
- Every non-negotiable rule must use "must".
- Every recommendation should use "should".
- Every accessibility rule must be testable in implementation.
- Prefer system consistency over local visual exceptions.

<!-- TYPEUI_SH_MANAGED_END -->
