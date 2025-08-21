import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";

// Exporta estadísticas y tabla como PDF multipágina
export function exportAnaliticoToPDF({
  filename,
  stats,
  tableRows
}: {
  filename: string,
  stats: { promocionadas: number, total: number, promedio: string, porcentaje: string },
  tableRows: Array<Array<string|number>>
}) {
  const pdf = new jsPDF({ orientation: "landscape", unit: "pt", format: "a4" });
  let y = 48;
  pdf.setFontSize(30);
  pdf.setTextColor("#1e5650");
  pdf.text("Estadísticas académicas", pdf.internal.pageSize.getWidth()/2, y, { align: 'center' });
  y += 38;
  pdf.setFontSize(16);
  pdf.setTextColor("#222");
  pdf.text(`Materias promocionadas: ${stats.promocionadas}/${stats.total}`, 60, y);
  pdf.text(`Promedio general: ${stats.promedio}`, 340, y);
  pdf.text(`Porcentaje completado: ${stats.porcentaje}%`, 600, y);
  y += 36;
  pdf.setFontSize(13);
  pdf.setTextColor("#222");
  // Tabla
  autoTable(pdf, {
    startY: y,
    head: [["ID", "Nombre", "Estado", "Nota", "Correlativas"]],
    body: tableRows,
    styles: { fontSize: 13, cellPadding: 6, textColor: [34,34,34] },
    headStyles: { fillColor: [30,86,80], textColor: 255, fontStyle: 'bold', fontSize: 14 },
    alternateRowStyles: { fillColor: [246, 255, 247] },
    margin: { left: 20, right: 20 },
    theme: 'striped',
    didParseCell: function (data) {
      // Año y semestre: fondo verde claro y texto más grande
      if (data.row.raw && typeof data.row.raw[0] === 'string') {
        const val = data.row.raw[0];
        if (val.endsWith('º año') || val === 'CINEU') {
          data.cell.styles.fillColor = [224, 247, 239];
          data.cell.styles.fontStyle = 'bold';
          data.cell.styles.fontSize = 15;
        }
        if (val.endsWith('º semestre')) {
          data.cell.styles.fillColor = [226, 245, 236];
          data.cell.styles.fontStyle = 'normal';
          data.cell.styles.fontSize = 13;
        }
      }
    },
    didDrawPage: (data) => {
      // Número de página
  const pageCount = pdf.getNumberOfPages();
  pdf.setFontSize(11);
  pdf.setTextColor("#888");
  pdf.text(`Página ${data.pageNumber} de ${pageCount}`, pdf.internal.pageSize.getWidth() - 90, pdf.internal.pageSize.getHeight() - 20);
    }
  });
  pdf.save(filename);
}
