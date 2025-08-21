"use client";

import React, {
  useState,
  useMemo,
  useEffect,
} from "react";
import { DatosMaterias, Materia } from "../../data/plan";
import { useMateriasStore } from "../../lib/materiasStore";

import Navbar from "../Navbar";
import styles from "./TablaMaterias.module.css";
import { exportAnaliticoToPDF } from "../../lib/exportPDF";
import { FaCheckCircle, FaChartBar } from "react-icons/fa";


// ...existing code...
export default function TablaPage() {
  // Exportar materias a JSON
  const handleExport = () => {
    const dataStr = JSON.stringify(materias, null, 2);
    const blob = new Blob([dataStr], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    // Fecha en formato YYYY-MM-DD
    const now = new Date();
    const yyyy = now.getFullYear();
    const mm = String(now.getMonth() + 1).padStart(2, '0');
    const dd = String(now.getDate()).padStart(2, '0');
    const fecha = `${yyyy}-${mm}-${dd}`;
    a.href = url;
    a.download = `materias-unc-${fecha}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  // Exportar analítico como PDF multipágina (estadísticas + tabla)
  const handleExportPDF = () => {
    // Preparar datos para la tabla
    const tableRows: Array<Array<string|number>> = [];
    // Agrupar materias por año y luego por semestre
    const materiasPorAnio = new Map();
    filteredMaterias.forEach(m => {
      const anio = m.anio;
      if (!materiasPorAnio.has(anio)) materiasPorAnio.set(anio, []);
      materiasPorAnio.get(anio).push(m);
    });
    Array.from(materiasPorAnio.keys()).sort((a, b) => {
      if (a === 'CINEU') return -1;
      if (b === 'CINEU') return 1;
      return a - b;
    }).forEach(anio => {
      // Encabezado de año
      tableRows.push([
        anio === 'CINEU' ? 'CINEU' : anio + 'º año', '', '', '', ''
      ]);
      if (anio !== 'CINEU') {
        const materiasAnio = materiasPorAnio.get(anio);
        const materiasPorSemestre = new Map();
        materiasAnio.forEach(m => {
          const semestre = m.semestre;
          if (!materiasPorSemestre.has(semestre)) materiasPorSemestre.set(semestre, []);
          materiasPorSemestre.get(semestre).push(m);
        });
        Array.from(materiasPorSemestre.keys()).sort((a, b) => a - b).forEach(semestre => {
          tableRows.push([
            semestre + 'º semestre', '', '', '', ''
          ]);
          materiasPorSemestre.get(semestre).forEach(m => {
            // Solo columnas visibles: ID, Nombre, Estado, Nota, Correlativas
            tableRows.push([
              m.id,
              m.nombre,
              ESTADOS[m.estado],
              m.estado === 2 ? m.nota : '',
              m.correlativas.join(", ")
            ]);
          });
        });
      } else {
        materiasPorAnio.get(anio).forEach(m => {
          tableRows.push([
            m.id,
            m.nombre,
            ESTADOS[m.estado],
            m.estado === 2 ? m.nota : '',
            m.correlativas.join(", ")
          ]);
        });
      }
    });
    exportAnaliticoToPDF({
      filename: "analitico-unc.pdf",
      stats: { promocionadas, total, promedio, porcentaje },
      tableRows
    });
  };
  const ESTADOS = [
    "Pendiente",
    "Regular",
    "Promocionada"
  ];

  const getEstadoRowClass = (estado: number) => {
    switch (estado) {
      case 0: return styles.noDisponibleRow;
      case 1: return styles.regularRow;
      case 2: return styles.aprobadaRow;
      default: return "";
    }
  };

  // Estado global con zustand
  const materias = useMateriasStore((state) => state.materias);
  const setMaterias = useMateriasStore((state) => state.setMaterias);
  const updateMateria = useMateriasStore((state) => state.updateMateria);

  // Ya no se recalculan estados por correlativas.

  // Handlers
  const handleEstadoChange = (id: number, newEstado: number) => {
    updateMateria(id, {
      estado: newEstado,
      nota: newEstado === 2 ? materias.find((m) => m.id === id)?.nota : 0,
    });
  };

  const handleReset = () => {
    if (confirm("Reiniciar materias al plan original")) {
      setMaterias(DatosMaterias);
    }
  };

  // Sincronización con LocalStorage 
  useEffect(() => {
    const key = `materias_local`;
    const stored = localStorage.getItem(key);
    if (stored) {
      try {
        const data = JSON.parse(stored);
        if (Array.isArray(data) && data.length > 0) {
          setMaterias(data);
          return;
        }
      } catch {}
    }
    setMaterias(DatosMaterias);
    localStorage.setItem(key, JSON.stringify(DatosMaterias));
  }, [setMaterias]);

  // Guardar cambios en LocalStorage
  useEffect(() => {
    const key = `materias_local`;
    localStorage.setItem(key, JSON.stringify(materias));
  }, [materias]);

  // Handlers
  // ...existing code...
  const handleNotaChange = (id: number, nuevaNota: number) => {
    updateMateria(id, { nota: nuevaNota });
  };

  // Importar materias desde JSON
  const handleImport = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const data = JSON.parse(event.target?.result as string);
        if (Array.isArray(data) && data.every(m => typeof m === 'object')) {
          setMaterias(data);
          alert("Datos importados correctamente.");
        } else {
          alert("El archivo no tiene el formato esperado.");
        }
      } catch {
        alert("Error al leer el archivo JSON.");
      }
    };
    reader.readAsText(file);
    // Limpiar el input para permitir importar el mismo archivo de nuevo si se desea
    e.target.value = "";
  };

  // Filtrar materias que no sean del CINEU para estadísticas
  const materiasSinCineu = materias.filter(m => m.anio !== 'CINEU');
  const total = materiasSinCineu.length;
  const promocionadas = materiasSinCineu.filter(m => m.estado === 2).length;
  const promocionadasConNota = materiasSinCineu.filter(m => m.estado === 2 && m.nota > 0);
  const promedio = promocionadasConNota.length > 0 ? (promocionadasConNota.reduce((acc, m) => acc + m.nota, 0) / promocionadasConNota.length).toFixed(2) : "-";
  const porcentaje = total > 0 ? ((promocionadas / total) * 100).toFixed(1) : "0";
  // Para la tabla, seguir mostrando todas
  const filteredMaterias = materias;

  return (
    <>
      <Navbar />
      <div className={styles.container}>
        <h1 className={styles.title}>Analitico</h1>
        {/* Barra superior de controles */}
        <div className={styles.topBar}>
          <div className={styles.topBarLeft}>
            <button onClick={handleExport} className={styles.exportBtn}>Exportar JSON</button>
            <button onClick={handleExportPDF} className={styles.exportBtn + ' ' + styles.exportPdfBtn}>Exportar PDF</button>
            <label className={styles.importBtn}>Importar JSON<input type="file" accept="application/json" onChange={handleImport} />
            </label>
          </div>
          <div style={{ flex: 1 }} />
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'flex-end' }}>
            <button className={styles.resetBtn} onClick={handleReset}>
              Reset
            </button>
          </div>
        </div>
        
        {/* Porcentaje de avance arriba de la tabla */}
        <div style={{ maxWidth: '100%', width: '100%', margin: '0 auto 18px auto' }}>
          <div style={{ fontWeight: 600, fontSize: '1.08rem', marginBottom: 6, textAlign: 'center' }}>{porcentaje}% Completado <span className={styles.promedioBadge}> - Promedio: {promedio}</span></div>
          <div className={styles.progressContainer} style={{ width: '100%' }}>
            <div
              className={styles.progressBar}
              style={{ width: `${porcentaje}%` }}
            />
          </div>
        </div>
        {/* Tabla visible en pantalla */}
        <div className={styles.tableScroll}>
          <div id="analitico-table-pdf">
            <table className={styles.table}>
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Nombre</th>
                  <th>Estado</th>
                  <th>Nota</th>
                  <th>Correlativas</th>
                </tr>
              </thead>
              <tbody>
                {(() => {
                  // Agrupar materias por año y luego por semestre
                  const materiasPorAnio = new Map();
                  filteredMaterias.forEach(m => {
                    const anio = m.anio;
                    if (!materiasPorAnio.has(anio)) materiasPorAnio.set(anio, []);
                    materiasPorAnio.get(anio).push(m);
                  });
                  // Renderizar por año y semestre
                  const rows = [];
                  Array.from(materiasPorAnio.keys()).sort((a, b) => {
                    if (a === 'CINEU') return -1;
                    if (b === 'CINEU') return 1;
                    return a - b;
                  }).forEach(anio => {
                    rows.push(
                      <tr key={"header-anio-" + anio} className={styles.anioHeaderRow}>
                        <td colSpan={7} className={styles.anioHeaderCell + ' ' + styles.anioHeaderCellYear + ' ' + styles.centrado}>
                          <span>{anio === 'CINEU' ? 'CINEU' : anio + 'º año'}</span>
                        </td>
                      </tr>
                    );
                    // Agrupar materias de este año por semestre
                    if (anio !== 'CINEU') {
                      const materiasAnio = materiasPorAnio.get(anio);
                      const materiasPorSemestre = new Map();
                      materiasAnio.forEach(m => {
                        const semestre = m.semestre;
                        if (!materiasPorSemestre.has(semestre)) materiasPorSemestre.set(semestre, []);
                        materiasPorSemestre.get(semestre).push(m);
                      });
                      Array.from(materiasPorSemestre.keys()).sort((a, b) => a - b).forEach(semestre => {
                        rows.push(
                          <tr key={"header-semestre-" + anio + '-' + semestre} className={styles.semestreHeaderRow}>
                            <td colSpan={7} className={styles.anioHeaderCell + ' ' + styles.anioHeaderCellSemestre + ' ' + styles.izquierda}>
                              <span>{semestre + 'º semestre'}</span>
                            </td>
                          </tr>
                        );
                        materiasPorSemestre.get(semestre).forEach(m => {
                          rows.push(
                            <tr
                              key={m.id}
                              className={
                                `${styles.row} ` +
                                (m.anio ? ` ${styles["anio" + m.anio]}` : "") +
                                ` ${getEstadoRowClass(m.estado)}`
                              }
                            >
                              <td>{m.id}</td>
                              <td>{m.nombre}</td>
                              <td>
                                <select
                                  className={styles.selectEstado}
                                  value={m.estado}
                                  onChange={e =>
                                    handleEstadoChange(m.id, Number(e.target.value))
                                  }
                                >
                                  {[0,1,2].map((val) => (
                                    <option key={val} value={val}>
                                      {ESTADOS[val]}
                                    </option>
                                  ))}
                                </select>
                              </td>
                              <td>
                                {m.estado === 2 && (
                                  <input
                                    type="number"
                                    className={styles.notaInput}
                                    value={m.nota ?? 0}
                                    min={4}
                                    max={10}
                                    onFocus={e => (e.target as HTMLInputElement).select()}
                                    onChange={e => {
                                      let value = Number(e.target.value);
                                      if (value < 4) value = 4;
                                      if (value > 10) value = 10;
                                      handleNotaChange(m.id, value);
                                    }}
                                  />
                                )}
                              </td>
                              <td>{m.correlativas.join(", ")}</td>
                            </tr>
                          );
                        });
                      });
                    } else {
                      // Solo materias CINEU, sin semestres
                      materiasPorAnio.get(anio).forEach(m => {
                        rows.push(
                          <tr
                            key={m.id}
                            className={
                              `${styles.row} ` +
                              (m.anio ? ` ${styles["anio" + m.anio]}` : "") +
                              ` ${getEstadoRowClass(m.estado)}`
                            }
                          >
                            <td>{m.id}</td>
                            <td>{m.nombre}</td>
                            <td>
                              <select
                                className={styles.selectEstado}
                                value={m.estado}
                                onChange={e =>
                                  handleEstadoChange(m.id, Number(e.target.value))
                                }
                              >
                                {[0,1,2].map((val) => (
                                  <option key={val} value={val}>
                                    {ESTADOS[val]}
                                  </option>
                                ))}
                              </select>
                            </td>
                            <td>
                              {m.estado === 2 && (
                                <input
                                  type="number"
                                  className={styles.notaInput}
                                  value={m.nota ?? 0}
                                  min={4}
                                  max={10}
                                  onFocus={e => (e.target as HTMLInputElement).select()}
                                  onChange={e => {
                                    let value = Number(e.target.value);
                                    if (value < 4) value = 4;
                                    if (value > 10) value = 10;
                                    handleNotaChange(m.id, value);
                                  }}
                                />
                              )}
                            </td>
                            <td>{m.correlativas.join(", ")}</td>
                          </tr>
                        );
                      });
                    }
                  });
                  return rows;
                })()}
              </tbody>
            </table>
          </div>
        </div>
        {/* Autor y redes */}
        <div style={{ marginTop: 40, color: '#888', fontSize: '0.98rem', textAlign: 'center' }}>
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8 }}>
            <span>Hecho por <strong>Ignacio Galoppo</strong></span>
            <div style={{ display: 'flex', gap: 16, marginTop: 2 }}>
              <a href="https://www.linkedin.com/in/ignacio-galoppo-b9623a184" target="_blank" rel="noopener noreferrer" title="LinkedIn" style={{ display: 'inline-flex', alignItems: 'center' }}>
                <svg width="32" height="32" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid" viewBox="0 0 256 256">
                  <path d="M218.123 218.127h-37.931v-59.403c0-14.165-.253-32.4-19.728-32.4-19.756 0-22.779 15.434-22.779 31.369v60.43h-37.93V95.967h36.413v16.694h.51a39.907 39.907 0 0 1 35.928-19.733c38.445 0 45.533 25.288 45.533 58.186l-.016 67.013ZM56.955 79.27c-12.157.002-22.014-9.852-22.016-22.009-.002-12.157 9.851-22.014 22.008-22.016 12.157-.003 22.014 9.851 22.016 22.008A22.013 22.013 0 0 1 56.955 79.27m18.966 138.858H37.95V95.967h37.97v122.16ZM237.033.018H18.89C8.58-.098.125 8.161-.001 18.471v219.053c.122 10.315 8.576 18.582 18.89 18.474h218.144c10.336.128 18.823-8.139 18.966-18.474V18.454c-.147-10.33-8.635-18.588-18.966-18.453" fill="#0A66C2"/>
                </svg>
              </a>
              <a href="https://github.com/galoppoignacio/" target="_blank" rel="noopener noreferrer" title="GitHub" style={{ display: 'inline-flex', alignItems: 'center' }}>
                <svg width="32" height="32" viewBox="0 0 32 32" fill="none"><rect width="32" height="32" rx="6" fill="#222"/><path d="M16 7.333c-4.6 0-8.333 3.733-8.333 8.333 0 3.68 2.387 6.8 5.693 7.907.42.08.573-.18.573-.4v-1.387c-2.313.507-2.8-1.12-2.8-1.12-.38-.96-.92-1.213-.92-1.213-.76-.52.06-.507.06-.507.84.06 1.28.867 1.28.867.747 1.28 1.96.913 2.44.693.073-.547.293-.913.533-1.12-1.847-.213-3.787-.92-3.787-4.093 0-.907.32-1.653.853-2.24-.087-.213-.373-1.08.08-2.253 0 0 .693-.227 2.267.853.66-.187 1.373-.28 2.08-.28.707 0 1.42.093 2.08.28 1.573-1.08 2.267-.853 2.267-.853.453 1.173.167 2.04.08 2.253.533.587.853 1.333.853 2.24 0 3.187-1.947 3.88-3.8 4.093.3.253.567.76.567 1.547v2.293c0 .22.153.48.573.4C21.947 22.467 24.333 19.347 24.333 15.667c0-4.6-3.733-8.334-8.333-8.334z" fill="white"/></svg>
              </a>
            </div>
          </div>
        </div>
    </div>
  </>
  );
}
