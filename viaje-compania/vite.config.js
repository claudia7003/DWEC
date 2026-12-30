import react from "@vitejs/plugin-react";

export default {
  plugins: [react()],
  // Vite prepara estas librerías al arrancar: si no, la primera vez que se importan recarga la página a medias
  optimizeDeps: { include: ["zod", "react-hook-form", "@hookform/resolvers/zod"] },
  server: {
    host: true, // para abrir la página desde tu navegador, fuera del contenedor
    port: 5173,
    watch: { usePolling: true }, // Docker no siempre avisa de que has guardado: Vite lo mira él
  },
};
