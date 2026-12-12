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

interface FilterProps {
    search: string,
    setSearch: Dispatch<SetStateAction<string>>,
    filtered: Item[] | null,
    setFiltered: Dispatch<SetStateAction<Item[] | null>>,
    items: Item[],
    placeholder?: string,

    className?: string,
    styling?: SearchStyling,
}

export default function Filter({
    search,
    setSearch,
    filtered,
    setFiltered,
    items,
    placeholder = "",

    className = "",
    styling = {
        variant: 'border',
        color: 'default',
        rounded: 'sharp',
        shadow: 'flat',
    },
}: FilterProps) {
    const inputRef = useRef<HTMLInputElement>(null)

    useEffect(() => {
        if (filtered === null) {
            setSearch("");
        }
    }, [filtered])

    function update(value: string) {
        setSearch(value)
        setFiltered(searchItems(value, items))
    }

    function keyDown(event: KeyboardEvent<HTMLDivElement>) {
        switch (event.key) {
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
            onKeyDown={keyDown}
        >
            <input className={styles.input}
                type="text"
                value={search}
                onChange={e => update(e.target.value)}
                placeholder={placeholder}
                ref={inputRef}
            />
        </div>
    );
}
