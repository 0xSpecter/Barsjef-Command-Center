import { useState } from "react";
import { Link } from "react-router";
import ThemeToggle from "~/components/ThemeToggle/ThemeToggle";
import styles from "./Navbar.module.scss";
import { ROUTES } from "~/routes";

export default function Navbar() {
    const [open, setOpen] = useState(false);
    const close = () => setOpen(false);

    return (
        <nav className={styles.navbar}>
            <Link to="/" className={styles.brand} onClick={close}>Name Here</Link>
            <ThemeToggle />
            <button className={styles.menu}
                type="button"
                onClick={() => setOpen(v => !v)}
                aria-expanded={open}
                aria-label="Menu"
            >
                ☰
            </button>
            <ul className={`${styles.links} ${open ? styles.open : ""}`}>
                <li>
                    <Link to={ROUTES.send} className={styles.link} onClick={close}>
                        Send
                    </Link>
                </li>
                <li>
                    <Link to={ROUTES.templates} className={styles.link} onClick={close}>
                        Templates
                    </Link>
                </li>
            </ul>
        </nav>
    );
}
