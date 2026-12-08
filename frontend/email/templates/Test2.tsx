import { Mail, Link } from "../components"
import { todoLink } from "../components/utils"

interface TestProps {

}

export default function Test2({ }: TestProps) {
    return (
        <Mail title="Test">
            <div className="test-container">
                <div>
                    Test 2 wewewiwi
                </div>
                <Link href={todoLink}>
                    This is a Link
                </Link>
            </div>
        </Mail>
    )
}
