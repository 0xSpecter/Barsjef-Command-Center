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

export const props: TestBliHvitProps = {
    title: "Bli Hvit",
    week: "UKE",
    weekNum: 51,
    greeting: "Heiiaa MG!",
    subGreeting: "Enda en hei xD :DD",
    bodyText: "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since 1966, when designers at Letraset and James Mosley, the librarian at St Bride Printing Library in London",
    links: ["Links"],
}

export const templateTitle = "Test Bli Hvit"

export default function TestBliHvit({
    title,
    week,
    weekNum,
    greeting,
    subGreeting,
    bodyText,
    links,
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
