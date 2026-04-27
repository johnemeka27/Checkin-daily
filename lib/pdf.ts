import jsPDF from "jspdf";
import type { Checkin } from "./storage";

export function createPDF(data: Checkin[]) {
  const doc = new jsPDF();

  doc.text("Wellness Report", 20, 20);

  let y = 40;

  data.forEach((c) => {
    doc.text(`${c.mood} - ${new Date(c.date).toDateString()}`, 20, y);
    y += 10;
  });

  doc.save("report.pdf");
}