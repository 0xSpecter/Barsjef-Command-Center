import { renderToStaticMarkup } from "react-dom/server";
import juice from "juice";
import css from "./styles/style.scss?inline"; // Custom vite import to inline styles
import type { ReactElement } from "react";

const prefix = '<!doctype html>'

export function renderEmail(email: ReactElement) {
    const html = prefix + renderToStaticMarkup(email);
    return juice(html, { extraCss: css, preserveMediaQueries: true });
}
