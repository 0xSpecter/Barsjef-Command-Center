import { useEffect, useState, type Dispatch, type SetStateAction } from "react";
import styles from "./Search.module.scss";
import { classNames, type Styling } from "~/style";
import { searchItems } from "./util";

export type CardStyling = Pick<Styling, "variant" | "color" | "rounded" | "shadow">;

export interface Item {
    label: string,
    matches?: string[],
    value?: any,
}

interface SearchProps {
    current: Item | null,
    setCurrent: Dispatch<SetStateAction<Item | null>>,
    items: Item[],

    className?: string,
    styling?: CardStyling,
}

export default function Search({
    current,
    setCurrent,
    items,

    className = "",
    styling = {
        variant: 'border',
        color: 'default',
        rounded: 'rounded',
        shadow: 'flat',
    },
}: SearchProps) {
    const [search, setSearch] = useState<string>("")
    const [options, setOptions] = useState<Item[]>([])

    useEffect(() => {
        setOptions(searchItems(search, items));
    }, [search])

    return (
        <div className={classNames(styles, styling, styles.card, className)}>
            <input className={styles.input}
                type="text"
                onChange={e => setSearch(e.target.value)}
            />
            <div className={styles.dropdown}>
                {options.length > 0 &&
                    options.map(item => {
                        return (
                            <span>
                                {item.label}
                            </span>
                        )
                    })
                }
            </div>
        </div>
    );
}
