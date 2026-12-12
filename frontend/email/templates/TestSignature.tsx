import { Mail, Link } from "../components"
import { todoLink } from "../components/utils"

interface TestSignatureProps {
    name: string,
    location: string,
    sendOff: string,
    section?: string,
    gang: string,
}

export const props: TestSignatureProps = {
    name: "Full name",
    location: "Address",
    sendOff: "Have a nice day",
    section: "Web",
    gang: "Mg",
}

export const templateTitle = "Test Signature"

export default function TestSignature({
    name,
    location,
    sendOff,
    section,
    gang,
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
