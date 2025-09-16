export type Route = "home" | "feed" | "search" | "profile" | `post:${string}`;

export function parseRoute(hash = location.hash): Route {
    const h = hash.replace(/^#\/?/, "");
    if (h.startsWith("post/")) return `post:${h.split("/")[1]}`;
    if (h === "feed") return "feed";
    if (h === "search") return "search";
    if (h === "profile") return "profile";
    return "home";
}
