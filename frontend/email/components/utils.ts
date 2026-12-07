export const todoLink = "https://www.example.com"

type arg = string | false | undefined | null;

export function concat(...args: arg[]): string {
    return args.filter(Boolean).join(" ")
}
