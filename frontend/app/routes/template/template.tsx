import Page from "~/components/Page/Page";
import type { Route } from "./+types/template";
import styles from "./template.module.scss"
import { templates } from "~/../email/templates"
import MailDisplay from "~/components/MailDisplay/MailDisplay";
import NotFound from "~/routes/not-found/not-found";

const findTemplate = (slug: string) => templates.find(temp => temp.slug === slug)

export function meta({ params }: Route.MetaArgs) {
    const template = findTemplate(params.slug)
    return [
        { title: template?.title ?? "Template not found" },
        { name: "description", content: template?.title ?? "Template" },
    ];
}

export default function Template({ params }: Route.ComponentProps) {
    const template = findTemplate(params.slug)
    if (!template) return <NotFound />

    const { title, props, component } = template
    return (
        <Page className={styles.container}>
            <h1 className={styles.title}>
                {title}
            </h1>
            <MailDisplay
                className={styles.mail}
                title={title}
                props={props}
                Mail={component}
            />
        </Page>
    )
}
