import Page from "~/components/Page/Page";
import Button from "~/components/Button/Button";
import type { Route } from "./+types/not-found";
import { useNavigate } from "react-router";
import styles from "./not-found.module.scss"

export function meta({ }: Route.MetaArgs) {
	return [
		{ title: "Page not found" },
		{ name: "description", content: "The requested page could not be found." },
	];
}

export default function NotFound() {
	const navigate = useNavigate()

	return (
		<Page className={styles.notFound}>
			<h1 className={styles.code}>404</h1>
			<p>The requested page could not be found.</p>
			<Button onClick={() => navigate("/")}>
				Go to the homepage
			</Button>
		</Page>
	)
}
