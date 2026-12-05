# Aurora — Panel interno (cliente)

Frontend del sistema de gestión hotelera Aurora (React + TypeScript + Vite + Tailwind). La documentación completa del proyecto está en el [README principal](../README.md).

```bash
cp .env.example .env
npm install
npm run dev      # http://localhost:5173
```

El panel necesita la API corriendo (`../server`, puerto 4000 por defecto).

```
src/
  pages/        Vistas de administrador, operador y login
  components/   Componentes reutilizables (KPI, modales, tablas, toasts)
  layouts/      Layouts por rol
  routes/       Rutas y protección por rol
  services/     Llamadas a la API (Axios)
  store/        Sesión (Zustand)
  types/        Tipos de dominio
```
