import type { Props } from "."
import { Mail, Link } from "../components"
import { todoLink } from "../components/utils"

interface TestBliHvitProps {
    title?: string,
    week?: string,
    weekNum: number,
    greeting: string,
    subGreeting: string,
    bodyText: string,
    links: string[],
}

export const props: Props = {
    title: {
        label: "Title",
        placeholder: "title",
        value: "Bli Hvit",
    },
    week: {
        label: "Week",
        placeholder: "UKE",
        value: "UKE",
    },
    weekNum: {
        label: "Week number",
        placeholder: "51",
        value: 51,
    },
    greeting: {
        label: "Greeting",
        placeholder: "greeting",
        value: "Heiiaa MG!",
    },
    subGreeting: {
        label: "Sub greeting",
        placeholder: "sub greeting",
        value: "Enda en hei xD :DD",
    },
    bodyText: {
        label: "Body text",
        placeholder: "body text",
        value: "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since 1966, when designers at Letraset and James Mosley, the librarian at St Bride Printing Library in London",
    },
    links: {
        label: "Links",
        placeholder: "links",
        value: ["Links"],
    },
}

export const templateTitle = "Test Bli Hvit"

export default function TestBliHvit({
    title = props.title.value,
    week = props.week.value,
    weekNum = props.weekNum.value,
    greeting = props.greeting.value,
    subGreeting = props.subGreeting.value,
    bodyText = props.bodyText.value,
    links = props.links.value,
}: TestBliHvitProps) {
    return (
        <Mail title="Test">
            <div className="test-bli-hvit">
                <div>
                    <span>
                        {title}
                    </span>
                    <div>
                        <span>
                            {week}
                        </span>
                        <span>
                            {weekNum}
                        </span>
                    </div>
                </div>
                <div>
                    <span>
                        {greeting}
                    </span>
                    <span>
                        {subGreeting}
                    </span>
                </div>
                <div>
                    <span>
                        {bodyText}
                    </span>
                </div>
                <ul>
                    {links.map((label, i) => {
                        return (
                            <li key={`${i}-link`}>
                                <Link href={todoLink}>
                                    {label}
                                </Link>
                            </li>
                        )
                    })}
                </ul>
            </div>
        </Mail>
    )
}
