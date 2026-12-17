import { api } from "~/domain/api";
import type { TemplateDto } from "./types";

export function getTemplates() {
    return api.get<TemplateDto>("/mail/templates")
}
