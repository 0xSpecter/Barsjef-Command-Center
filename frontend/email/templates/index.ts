import type { ComponentType } from "react"

const modules = import.meta.glob<ComponentType>("./*.tsx", {
    eager: true,
    import: "default",
})

export const templates = Object.entries(modules).map(([path, component]) => ({
    name: path.slice(2, -4),   // "./Test.tsx" → "Test"
    component,
}))
