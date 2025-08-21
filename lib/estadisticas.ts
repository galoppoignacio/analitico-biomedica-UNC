import { DatosMaterias } from "../data/plan";

export function getEstadisticas() {
  const total = DatosMaterias.length;
  const promocionadas = DatosMaterias.filter(m => m.estado === 2).length;
  const faltan = total - promocionadas;
  const promocionadasConNota = DatosMaterias.filter(m => m.estado === 2 && m.nota > 0);
  const promedio = promocionadasConNota.length > 0 ? (promocionadasConNota.reduce((acc, m) => acc + m.nota, 0) / promocionadasConNota.length).toFixed(2) : "-";
  return { promocionadas, faltan, promedio };
}
