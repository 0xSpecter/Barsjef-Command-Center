import type { Item } from "./Search";

export function searchItems(search: string, items: Item[], algorithim: string = "fuzzy"): Item[] {
    if (algorithim === "fuzzy") {
        return fuzzy(search, items)
    } else {
        return direct(search, items)
    }
}

type Match = {
    score: number,
    item: Item,
}

function fuzzy(search: string, items: Item[]): Item[] {
    const segments = search.toLowerCase().split(/\s+/).filter(Boolean);

    if (segments.length === 0) return items;

    const matches: Match[] = []

    for (const item of items) {
        let score = 0

        for (let match of item.matches ?? [item.label]) {
            match = match.toLowerCase()
            let matchScore = 0

            for (const seg of segments) {
                if (match.includes(seg)) {
                    matchScore += 1
                }
            }

            if (matchScore > score) {
                score = matchScore
            }
        }

        if (score > 0) {
            matches.push({
                score,
                item,
            })
        }
    }

    matches.sort((a, b) => b.score - a.score)

    return matches.map(match => match.item);
}

function direct(search: string, items: Item[]): Item[] {
    return items
}
