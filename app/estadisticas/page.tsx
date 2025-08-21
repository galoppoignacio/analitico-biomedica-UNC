"use client";


import Navbar from "../Navbar";
import styles from "./Estadisticas.module.css";
import { useMateriasStore } from "../../lib/materiasStore";
import { FaCheckCircle, FaClipboardList, FaStar, FaChartBar } from "react-icons/fa";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

export default function EstadisticasPage() {
  const router = useRouter();
  const planActivo = useMateriasStore((state) => state.planActivo);
  const materias2025 = useMateriasStore((state) => state.materias2025);
  const materias2005 = useMateriasStore((state) => state.materias2005);
  useEffect(() => {
    if (!planActivo) {
      router.replace("/");
    }
  }, [planActivo, router]);
  const materias = planActivo === '2025' ? materias2025 : materias2005;
  // Ignorar materias del CINEU para los cálculos
  const materiasSinCineu = materias.filter(m => m.anio !== 'CINEU');
  const total = materiasSinCineu.length;
  const promocionadas = materiasSinCineu.filter(m => m.estado === 2).length;
  const faltan = total - promocionadas;
  const promocionadasConNota = materiasSinCineu.filter(m => m.estado === 2 && m.nota > 0);
  const promedio = promocionadasConNota.length > 0 ? (promocionadasConNota.reduce((acc, m) => acc + m.nota, 0) / promocionadasConNota.length).toFixed(2) : "-";
  const porcentaje = total > 0 ? ((promocionadas / total) * 100).toFixed(1) : "0";
  return (
    <>
      <Navbar />
      <main className={styles.mainStats} style={{ background: '#e0f7ef' }}>
        <h1 style={{textAlign:'center', color:'#1e5650', fontWeight:700, letterSpacing:1}}>Estadísticas académicas</h1>
        <ul className={styles.statsList}>
          <li><span className={styles.statsIcon}><FaCheckCircle /></span> <span><b>Materias promocionadas:</b> {promocionadas}/{total}</span></li>
          <li><span className={styles.statsIcon}><FaChartBar /></span> <span><b>Promedio general:</b> {promedio}</span></li>
          <li><span className={styles.statsIcon}><FaChartBar /></span> <span><b>Porcentaje completado:</b> {porcentaje}%</span></li>
        </ul>
        <p className={styles.detalle}>Podés ver el detalle y editar tus materias desde la pestaña <b>Analitico</b>.</p>
      </main>
    </>
  );
}
