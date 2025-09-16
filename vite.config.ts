import { defineConfig } from "vite";
import tailwindcss from "@tailwindcss/vite";
import { VitePWA } from "vite-plugin-pwa";

export default defineConfig({
    plugins: [
        tailwindcss(),
        VitePWA({
            manifest: false,
            registerType: "autoUpdate",
            injectRegister: "auto",
            includeAssets: [
                "icons/*",
                "offline.html",
            ],
            workbox: {
                globPatterns: ["**/*.{js,css,html,ico,png,svg,json,webmanifest}"],
                navigateFallback: "/index.html",
                runtimeCaching: [
                    {
                        urlPattern: ({ request }) => request.destination === "image",
                        handler: "StaleWhileRevalidate",
                        options: {
                            cacheName: "images",
                            expiration: { maxEntries: 60, maxAgeSeconds: 60 * 60 * 24 * 30 },
                        },
                    },
                ],
            },
        }),
    ],
});
