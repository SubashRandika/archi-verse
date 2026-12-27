import { createCn } from "cn/engine";
import tables from "./cn-tables";

/**
 * Joins class names; of conflicting Tailwind utilities, the last one wins. The tables know our
 * own text sizes: without them, `text-label` is taken for a colour and dropped when a text
 * colour follows. After adding a size or another theme scale to globals.css, run
 * `npm run build:cn` (utils.test.ts fails until then).
 */
export const cn = createCn(tables);
