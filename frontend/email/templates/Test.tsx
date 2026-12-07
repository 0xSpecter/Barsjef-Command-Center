import { Mail, Link } from "../components"
import { todoLink } from "../components/utils"

interface TestProps {

}

export default function Test({ }: TestProps) {
    return (
        <Mail title="Test">
            <div className="test-container">
                <div>
                    Test
                </div>
                <Link href={todoLink}>
                    This is a Link
                </Link>
            </div>
        </Mail>
    )
}
