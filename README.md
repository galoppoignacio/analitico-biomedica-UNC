# Analitico-Biomedica-UNC

Esta aplicación es un analítico interactivo para estudiantes de Ingeniería Biomédica (UNC). Permite llevar un registro de todas las materias de la carrera, su estado (pendiente, regular o promocionada), notas, porcentaje de avance y promedio.

## Características principales

- **Registro de materias:** Marca materias como aprobadas o pendientes. Guarda tu progreso.
- **Porcentaje de avance:** Visualiza el porcentaje completado de la carrera en tiempo real.
- **Resumen y estadísticas:** Consulta cuántas materias llevás aprobadas, cuántas te faltan y tu promedio general.
- **Importar/exportar estado:** Podés guardar tu avance en un archivo JSON y restaurarlo en cualquier momento o dispositivo.
- **Visualización clara:** Tabla interactiva para ver tu situación académica de un vistazo. Interfaz responsive y menú adaptado a dispositivos móviles.
- **Exportar como PDF:** Descargá tu analítico en formato PDF para imprimir o compartir fácilmente.

## Estructura del Proyecto

- `app/` - Componentes y páginas principales de la aplicación (Next.js).
- `data/plan.ts` - Definición de materias, correlatividades, modalidades y años.
- `styles/` - Estilos globales y módulos CSS.


## Deploy online

Podés usar la app directamente desde Vercel, sin instalar nada:

👉 [analitico-biomedica-unc.vercel.app](https://analitico-biomedica-unc.vercel.app/)

---

## Personalización

- Para adaptar el plan de materias, editá el archivo `data/plan.ts`.
- Para cambiar estilos, modificá los archivos en `styles/`.


## Tecnologías utilizadas

- Next.js (React)
- TypeScript
- Zustand (state management)
- CSS Modules
- jsPDF y jspdf-autotable
- html2canvas


## Autor

Ignacio Galoppo
