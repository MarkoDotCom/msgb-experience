# msgb-experience

App Vite + React para gestión de experiencia laboral (en memoria, sin backend).

## Stack

- **Bundler**: Vite 8
- **Lenguaje**: TypeScript 6 (strict)
- **UI**: MUI v9 (`@mui/material`, `@mui/icons-material`) + Emotion
- **Runtime**: React 19
- **Auth**: Ninguna
- **Persistencia**: Ninguna — estado en memoria con `useState`

## Estructura

```
src/
├── main.tsx                      # Punto de entrada: ThemeProvider + createRoot
├── App.tsx                       # Raíz: toda la lógica de estado (entries, dialog)
├── theme.ts                      # Tema MUI (mismos colores que msgb-users)
├── types/
│   └── experience.ts             # WorkExperience, WorkExperienceEntry, EMPTY_EXPERIENCE
├── components/
│   ├── ExperienceList.tsx        # Lista de cards (o EmptyState si vacío)
│   ├── ExperienceCard.tsx        # Card individual con botones edit/delete
│   ├── ExperienceFormDialog.tsx  # Modal add/edit con validación
│   └── EmptyState.tsx            # Placeholder cuando no hay entradas
└── utils/
    └── dateHelpers.ts            # formatYearMonth, formatDateRange
```

## Comandos

```bash
npm run dev      # Servidor de desarrollo (http://localhost:5173)
npm run build    # Build de producción (dist/)
npm run lint     # ESLint
npm run preview  # Preview del build de producción
```

## Convenciones

- Todo el estado vive en `App.tsx`. Los componentes hijos son controlados.
- Validación de formulario inline en `ExperienceFormDialog.tsx` (sin librerías externas).
- IDs generados con `crypto.randomUUID()`.
- Fechas en formato `YYYY-MM` internamente; mostradas como "Mmm YYYY" al usuario.
- Alias `@/` → `./src/` disponible en todos los imports.
