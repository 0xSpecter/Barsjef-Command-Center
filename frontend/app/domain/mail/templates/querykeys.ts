
export const templateKeys = {
    all: ["templates"] as const,
    details: () => [...templateKeys.all, "details"],
    detail: (id: string) => [...templateKeys.details(), id],
}
