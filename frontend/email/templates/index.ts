import type { ComponentType } from "react"

interface Prop {
    label: string,
    placeholder: string,
    default: any,
}

export type Props = Record<string, Prop>;

export interface TemplateModule {
    templateTitle: string,
    props: Props,
    default: ComponentType<any>,
}

const modules = import.meta.glob<TemplateModule>("./*.tsx", { eager: true })

export const templates = Object.entries(modules).map(([path, {
    templateTitle,
    props,
    default: component,
}]) => ({
    slug: path.slice(2, -4),   // "./Test.tsx" → "Test"
    title: templateTitle,
    props,
    component,
}))
