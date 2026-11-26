import {defineConfig} from "vite";
import react from "@vitejs/plugin-react";
import {VitePWA} from "vite-plugin-pwa";
export default defineConfig({base:"./",plugins:[react(),VitePWA({registerType:"autoUpdate",includeAssets:["icon-192.png"],manifest:{name:"90-Day Full-Stack + English Planner",short_name:"My Planner",start_url:".",display:"standalone",background_color:"#0f172a",theme_color:"#4f46e5",icons:[{src:"icon-192.png",sizes:"192x192",type:"image/png"},{src:"icon-512.png",sizes:"512x512",type:"image/png"}]}})]});
