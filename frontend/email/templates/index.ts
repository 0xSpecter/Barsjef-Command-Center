import type { ComponentType } from "react"

interface TemplateModule {
    templateTitle: string,
    props: Record<string, any>,
    default: ComponentType<any>,
}

const modules = import.meta.glob<TemplateModule>("./*.tsx", { eager: true })

export const templates = Object.values(modules).map(({
    templateTitle,
    props,
    default: component,
}) => ({
    title: templateTitle,
    props,
    component,
}))
