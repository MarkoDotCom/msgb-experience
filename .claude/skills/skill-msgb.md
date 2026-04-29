# skill-msgb — Agregar campo al formulario de experiencia

Cuando el usuario invoque esta skill, guía el proceso de agregar un nuevo campo al modelo `WorkExperience` siguiendo las convenciones del proyecto.

## Contexto del proyecto

- Stack: Vite + React 19 + TypeScript strict + MUI v9
- Estado centralizado en `App.tsx` (sin Redux ni Context adicional)
- Tipos en `src/types/experience.ts` — interfaz `WorkExperience` y constante `EMPTY_EXPERIENCE`
- Validación inline en `ExperienceFormDialog.tsx` (sin librerías externas)
- IDs con `crypto.randomUUID()`, fechas en formato `YYYY-MM`
- Alias `@/` disponible para imports desde `src/`

## Pasos a seguir

1. **Pedir confirmación** al usuario: ¿cuál es el nombre y tipo del nuevo campo?
   - Ejemplo: `skills: string[]`, `salary: number | null`, `remote: boolean`

2. **Actualizar el tipo** en `src/types/experience.ts`:
   - Agregar la propiedad a `WorkExperience`
   - Agregar el valor por defecto en `EMPTY_EXPERIENCE`

3. **Actualizar `ExperienceFormDialog.tsx`**:
   - Agregar el input MUI correspondiente al tipo:
     - `string` → `<TextField>`
     - `boolean` → `<Checkbox>` o `<Switch>` dentro de `<FormControlLabel>`
     - `string[]` → `<TextField>` con chips o `<Select multiple>`
     - `number` → `<TextField type="number">`
   - Agregar validación inline si el campo es requerido (misma estructura que los campos existentes)

4. **Actualizar `ExperienceCard.tsx`**:
   - Mostrar el nuevo campo en la card, manteniendo la jerarquía visual existente

5. **Verificar `App.tsx`**:
   - Confirmar que los handlers `handleSave` y `handleEdit` no necesitan cambios
   - Si el campo requiere transformación al guardar, aplicarla ahí

## Reglas de estilo

- No agregar comentarios salvo que el WHY no sea obvio
- Usar componentes MUI v9 (no v4/v5 API legacy)
- Mantener validación local en el componente, sin extraer a utils salvo reutilización clara
- Respetar el orden de campos del formulario (empresa → cargo → fechas → ubicación → descripción)

## Ejemplo de invocación

> /skill-msgb agregar campo "url" de tipo string opcional para link al trabajo
