import { useState, useEffect, type Dispatch, type SetStateAction, useRef, type KeyboardEvent } from "react";
import styles from "./Search.module.scss";
import { classNames, type Styling } from "~/style";
import { searchItems } from "./util";

export type SearchStyling = Pick<Styling, "variant" | "color" | "rounded" | "shadow">;

export interface Item {
    label: string,
    matches?: string[],
    value?: any,
}

interface SearchProps {
    current: Item | null,
    setCurrent: Dispatch<SetStateAction<Item | null>>,
    items: Item[],
    placeholder?: string,

    className?: string,
    styling?: SearchStyling,
}

export default function Search({
    current,
    setCurrent,
    items,
    placeholder = "",

    className = "",
    styling = {
        variant: 'border',
        color: 'default',
        rounded: 'sharp',
        shadow: 'flat',
    },
}: SearchProps) {
    const [search, setSearch] = useState<string>("")
    const [options, setOptions] = useState<Item[]>([])
    const [selection, setSelection] = useState<number>(0)
    const [open, setOpen] = useState<boolean>(false)
    const inputRef = useRef<HTMLInputElement>(null)

    useEffect(() => {
        setSearch(current?.label ?? "")
    }, [current])

    function update(value: string) {
        setSearch(value)
        setOptions(searchItems(value, items))
        setSelection(0)
        setOpen(true)
    }

    function select(item: Item | null) {
        setCurrent(item)
        setSearch(item?.label ?? "")
        setOpen(false)
        inputRef.current?.blur()
    }

    function keyDown(event: KeyboardEvent<HTMLDivElement>) {
        switch (event.key) {
            case "Enter":
                select(options[selection] ?? null)
                break

            case "Tab":
            case "ArrowDown":
                setSelection(i => (i + 1) % options.length)
                break

            case "ArrowUp":
                setSelection(i => (i - 1 + options.length) % options.length)
                break

            case "Escape":
                inputRef.current?.blur()
                break

            default:
                return
        }
        event.preventDefault()
    }

    return (
        <div className={classNames(styles, styling, styles.search, className)}
            onFocus={() => update(search)}
            onBlur={() => setOpen(false)}
            onKeyDown={keyDown}
        >
            <input className={styles.input}
                type="text"
                value={search}
                onChange={e => update(e.target.value)}
                placeholder={placeholder}
                ref={inputRef}
            />
            {open &&
                <ul className={styles.dropdown}>
                    {options.length > 0 ?
                        options.map((item, i) => {
                            return (
                                <li className={`${styles.dropdownItem} ${selection === i && styles.selected}`}
                                    key={`${item.label} ${i}`}
                                    onClick={() => select(item)}
                                    onMouseDown={e => e.preventDefault()}
                                >
                                    {item.label}
                                </li>
                            )
                        })
                        :
                        <li className={styles.noMatches}
                            onClick={() => select(null)}
                            onMouseDown={e => e.preventDefault()}
                        >
                            Clear
                        </li>
                    }
                </ul>
            }
        </div>
    );
}
