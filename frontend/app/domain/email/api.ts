import { api } from "../api";

export function getTemplate() {
    return api.get("email");
}
