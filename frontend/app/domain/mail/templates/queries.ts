import { useQuery } from "@tanstack/react-query";
import { getTemplates } from "./api";
import { templateKeys } from "./querykeys";

export function useGetTemplates() {
    return useQuery({
        queryKey: templateKeys.details(),
        queryFn: getTemplates
    })
}
