import type { ModuleText } from "../../types";
import { en } from "./en";
import { messages, steps } from "./shared";
import { si } from "./si";

/**
 * Attribute-Based Access Control (ABAC) module text in every language. SERVER ONLY: read by the concept routes and
 * delivered as route data (ESLint forbids importing it from client code).
 */
export const attributeBasedAccessControlText: ModuleText = { steps, messages, locales: { en, si } };
