// Plan 2005 de Ingeniería Biomédica UNC
// Estructura igual a Materia del plan actual
export interface Materia2005 {
  id: number;
  nombre: string;
  estado: number; // 0 = pendiente, 1 = regular, 2 = promocionada
  nota: number;
  correlativas: number[];
  anio: number | string;
  semestre: number | string;
}

export const DatosMaterias2005: Materia2005[] = [
  { id: 1, nombre: 'Matemática', anio: 'CINEU', semestre: 'CINEU', estado: 0, nota: 0, correlativas: [] },
  { id: 2, nombre: 'Física', anio: 'CINEU', semestre: 'CINEU', estado: 0, nota: 0, correlativas: [] },
  { id: 3, nombre: 'Ambientación Universitaria', anio: 'CINEU', semestre: 'CINEU', estado: 0, nota: 0, correlativas: [] },
  { id: 4, nombre: 'Introducción a la Matemática', anio: 1, semestre: 1, estado: 0, nota: 0, correlativas: [] },
  { id: 5, nombre: 'Química Aplicada', anio: 1, semestre: 1, estado: 0, nota: 0, correlativas: [] },
  { id: 6, nombre: 'Taller y laboratorio', anio: 1, semestre: 1, estado: 0, nota: 0, correlativas: [] },
  { id: 7, nombre: 'Introducción a la Ingeniería', anio: 1, semestre: 1, estado: 0, nota: 0, correlativas: [] },
  { id: 8, nombre: 'Representación Gráfica', anio: 1, semestre: 1, estado: 0, nota: 0, correlativas: [] },
  { id: 9, nombre: 'Informática', anio: 1, semestre: 2, estado: 0, nota: 0, correlativas: [] },
  { id: 10, nombre: 'Análisis Matemático I', anio: 1, semestre: 2, estado: 0, nota: 0, correlativas: [] },
  { id: 11, nombre: 'Química Orgánica y Biológica', anio: 1, semestre: 2, estado: 0, nota: 0, correlativas: [] },
  { id: 12, nombre: 'Física I', anio: 1, semestre: 2, estado: 0, nota: 0, correlativas: [] },
  { id: 13, nombre: 'Álgebra Lineal', anio: 1, semestre: 2, estado: 0, nota: 0, correlativas: [] },
  { id: 14, nombre: 'Física II', anio: 2, semestre: 3, estado: 0, nota: 0, correlativas: [] },
  { id: 15, nombre: 'Probabilidad y Estadística', anio: 2, semestre: 3, estado: 0, nota: 0, correlativas: [] },
  { id: 16, nombre: 'Análisis Matemático II', anio: 2, semestre: 3, estado: 0, nota: 0, correlativas: [] },
  { id: 17, nombre: 'Métodos Numéricos', anio: 2, semestre: 3, estado: 0, nota: 0, correlativas: [] },
  { id: 18, nombre: 'Introducción a la Biología', anio: 2, semestre: 3, estado: 0, nota: 0, correlativas: [] },
  { id: 19, nombre: 'Teoría de Señales y Sistemas Lineales', anio: 2, semestre: 4, estado: 0, nota: 0, correlativas: [] },
  { id: 20, nombre: 'Análisis Matemático III', anio: 2, semestre: 4, estado: 0, nota: 0, correlativas: [] },
  { id: 21, nombre: 'Física Biomédica', anio: 2, semestre: 4, estado: 0, nota: 0, correlativas: [] },
  { id: 22, nombre: 'Anatomía para Ingenieros', anio: 2, semestre: 4, estado: 0, nota: 0, correlativas: [] },
  { id: 23, nombre: 'Electrónica', anio: 2, semestre: 4, estado: 0, nota: 0, correlativas: [] },
  { id: 24, nombre: 'Procesamiento de Señales', anio: 3, semestre: 5, estado: 0, nota: 0, correlativas: [] },
  { id: 25, nombre: 'Electrotecnia General y Máquinas Eléctricas', anio: 3, semestre: 5, estado: 0, nota: 0, correlativas: [] },
  { id: 26, nombre: 'Biomateriales', anio: 3, semestre: 5, estado: 0, nota: 0, correlativas: [] },
  { id: 27, nombre: 'Electrónica digital I', anio: 3, semestre: 5, estado: 0, nota: 0, correlativas: [] },
  { id: 28, nombre: 'Módulo de Inglés', anio: 3, semestre: 6, estado: 0, nota: 0, correlativas: [] },
  { id: 29, nombre: 'Teoría de Redes y Control', anio: 3, semestre: 6, estado: 0, nota: 0, correlativas: [] },
  { id: 30, nombre: 'Estática y Resistencia de Materiales', anio: 3, semestre: 6, estado: 0, nota: 0, correlativas: [] },
  { id: 31, nombre: 'Modelos y Simulación', anio: 3, semestre: 6, estado: 0, nota: 0, correlativas: [] },
  { id: 32, nombre: 'Fisiología Humana', anio: 3, semestre: 6, estado: 0, nota: 0, correlativas: [] },
  { id: 33, nombre: 'Instalaciones Hospitalarias', anio: 4, semestre: 7, estado: 0, nota: 0, correlativas: [] },
  { id: 34, nombre: 'Fisiopatología', anio: 4, semestre: 7, estado: 0, nota: 0, correlativas: [] },
  { id: 35, nombre: 'Electrónica Analógica', anio: 4, semestre: 7, estado: 0, nota: 0, correlativas: [] },
  { id: 36, nombre: 'Electrónica digital II', anio: 4, semestre: 7, estado: 0, nota: 0, correlativas: [] },
  { id: 37, nombre: 'Transductores y Sensores', anio: 4, semestre: 7, estado: 0, nota: 0, correlativas: [] },
  { id: 38, nombre: 'Biomecánica', anio: 4, semestre: 8, estado: 0, nota: 0, correlativas: [] },
  { id: 39, nombre: 'Instrumentación Biomédica', anio: 4, semestre: 8, estado: 0, nota: 0, correlativas: [] },
  { id: 40, nombre: 'Economía', anio: 4, semestre: 8, estado: 0, nota: 0, correlativas: [] },
  { id: 41, nombre: 'Medicina Nuclear', anio: 4, semestre: 8, estado: 0, nota: 0, correlativas: [] },
  { id: 42, nombre: 'Ingeniería Hospitalaria', anio: 4, semestre: 8, estado: 0, nota: 0, correlativas: [] },
  { id: 43, nombre: 'Práctica Profesional Supervisada', anio: 5, semestre: 9, estado: 0, nota: 0, correlativas: [] },
  { id: 44, nombre: 'Ingeniería en Rehabilitación', anio: 5, semestre: 9, estado: 0, nota: 0, correlativas: [] },
  { id: 45, nombre: 'Imágenes en Medicina', anio: 5, semestre: 9, estado: 0, nota: 0, correlativas: [] },
  { id: 46, nombre: 'Gestión de Organizaciones Industriales', anio: 5, semestre: 10, estado: 0, nota: 0, correlativas: [] },
  { id: 47, nombre: 'Proyecto Integrador', anio: 5, semestre: 10, estado: 0, nota: 0, correlativas: [] },
  { id: 48, nombre: 'Seguridad e Higiene Industrial y Ambiental', anio: 5, semestre: 10, estado: 0, nota: 0, correlativas: [] },
];
