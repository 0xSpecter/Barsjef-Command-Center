import type { Props } from "."
import { Mail, Link } from "../components"
import { todoLink } from "../components/utils"

interface TestSignatureProps {
    name: string,
    location: string,
    sendOff: string,
    section?: string,
    gang: string,
}

export const templateTitle = "Test Signature"

export const props: Props = {
    name: {
        label: "Name",
        placeholder: "name",
        default: 'Sigurd R Thornes',
    },
    location: {
        label: "Location",
        placeholder: "Sigurd Slembes veg 8B",
        default: 'Elgeseter Gate 1',
    },
    section: {
        label: "Section",
        placeholder: "section",
        default: 'Web',
    },
    gang: {
        label: "Gang",
        placeholder: "gang",
        default: 'MG',
    },
    sendOff: {
        label: "Send off",
        placeholder: "Mvh",
        default: 'Med vennlig rekehilsen',
    },
}


export default function TestSignature({
    name = props.name.default,
    location = props.location.default,
    sendOff = props.sendOff.default,
    section = props.section.default,
    gang = props.gang.default,
}: TestSignatureProps) {
    return (
        <Mail title="Test">
            <div className="test-signature">
                <span>
                    {sendOff}
                </span>
                <span>
                    {name}
                </span>
                <div>
                    {section &&
                        <span>
                            {section},
                        </span>
                    }
                    <span>
                        {gang}
                    </span>
                </div>
                <span>
                    {location}
                </span>
            </div>
        </Mail>
    )
}
