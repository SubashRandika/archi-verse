import type { CategoryDefinition } from "../types";

export const designSystems: CategoryDefinition = {
  id: "design-systems",
  title: "Design Systems & UI Platform Architecture",
  shortTitle: "Design systems",
  description:
    "The shared foundations, components, tooling and governance that let many teams build consistent, accessible interfaces.",
  icon: "design-systems",
  order: 11,
  concepts: [
    {
      id: "design-system-architecture",
      title: "Design System Architecture",
      moduleId: "design-system-architecture",
      keywords: [
        "UI kit",
        "pattern library",
        "foundations",
        "primitives",
        "single source of truth",
      ],
    },
    {
      id: "component-libraries",
      title: "Component Libraries",
      keywords: ["shadcn/ui", "Base UI", "Radix", "MUI", "component API"],
      moduleId: "component-libraries",
    },
    {
      id: "design-tokens",
      title: "Design Tokens",
      keywords: ["tokens", "Style Dictionary", "semantic tokens", "aliases", "DTCG"],
      moduleId: "design-tokens",
    },
    {
      id: "theming",
      title: "Theming",
      keywords: ["dark mode", "light mode", "dark theme", "color-scheme", "white label"],
      moduleId: "theming",
    },
    {
      id: "css-architecture",
      title: "CSS Architecture",
      keywords: ["BEM", "ITCSS", "cascade layers", "@layer", "specificity", "!important"],
      moduleId: "css-architecture",
    },
    {
      id: "css-modules",
      title: "CSS Modules",
      keywords: ["module.css", "composes", "scoped CSS", "class names", ":global"],
      moduleId: "css-modules",
    },
    {
      id: "css-in-js",
      title: "CSS-in-JS",
      moduleId: "css-in-js",
      keywords: [
        "styled-components",
        "Emotion",
        "vanilla-extract",
        "StyleX",
        "zero-runtime",
        "styled",
      ],
    },
    {
      id: "tailwind-css",
      title: "Tailwind CSS",
      moduleId: "tailwind-css",
      keywords: [
        "utility classes",
        "utility-first",
        "tailwind-merge",
        "Preflight",
        "arbitrary values",
      ],
    },
    {
      id: "css-variables",
      title: "CSS Variables",
      moduleId: "css-variables",
      keywords: [
        "custom properties",
        "css custom properties",
        "var()",
        "--variable",
        "@property",
        "setProperty",
        "fallback",
        ":root",
      ],
    },
    {
      id: "shadow-dom",
      title: "Shadow DOM",
    },
    {
      id: "web-components",
      title: "Web Components",
      keywords: ["custom elements"],
    },
    {
      id: "accessibility",
      title: "Accessibility",
      keywords: ["a11y"],
    },
    {
      id: "wcag",
      title: "WCAG",
      keywords: ["accessibility guidelines"],
    },
    {
      id: "aria",
      title: "ARIA",
      keywords: ["WAI-ARIA", "roles"],
    },
    {
      id: "internationalization",
      title: "Internationalization (i18n)",
      keywords: ["i18n"],
    },
    {
      id: "localization",
      title: "Localization (l10n)",
      keywords: ["l10n", "translations"],
    },
    {
      id: "right-to-left",
      title: "Right-to-Left (RTL)",
      keywords: ["RTL", "bidi", "logical properties"],
    },
    {
      id: "responsive-design",
      title: "Responsive Design",
    },
    {
      id: "storybook",
      title: "Storybook",
    },
    {
      id: "component-versioning",
      title: "Component Versioning",
    },
    {
      id: "design-system-governance",
      title: "Design System Governance",
    },
  ],
};
