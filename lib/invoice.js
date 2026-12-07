import { jsPDF } from "jspdf";

// Optional: downloadable PDF receipt for a Confirmed / Completed booking
export function downloadInvoice(b) {
  const doc = new jsPDF();
  const line = (label, value, y) => {
    doc.setFont("helvetica", "bold");
    doc.text(label, 20, y);
    doc.setFont("helvetica", "normal");
    doc.text(String(value), 85, y);
  };

  doc.setFillColor(232, 89, 12);
  doc.rect(0, 0, 210, 32, "F");
  doc.setTextColor(255, 255, 255);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(22);
  doc.text("StudioSpace", 20, 20);
  doc.setFontSize(11);
  doc.text("BOOKING INVOICE", 150, 20);

  doc.setTextColor(30, 30, 30);
  doc.setFontSize(12);
  line("Invoice no.", `SS-${String(b._id).slice(-8).toUpperCase()}`, 50);
  line("Issued on", new Date().toLocaleDateString(), 60);
  line("Status", b.status, 70);

  line("Studio", b.studioTitle, 90);
  line("Location", b.studioLocation || "-", 100);
  line("Host", `${b.hostName} (${b.hostEmail})`, 110);
  line("Booked by", `${b.userName} (${b.userEmail})`, 120);

  line("Date", b.date, 140);
  line("Time", `${b.startTime} - ${b.endTime}`, 150);
  line("Duration", `${b.hours} hour(s)`, 160);
  line("Hourly rate", `$${b.hourlyRate}`, 170);
  line("Security deposit", `$${b.deposit} (refundable)`, 180);

  doc.setDrawColor(200);
  doc.line(20, 190, 190, 190);
  doc.setFontSize(15);
  line("Total paid", `$${Number(b.total).toFixed(2)}`, 202);

  doc.setFontSize(10);
  doc.setTextColor(120);
  doc.text("Thank you for booking with StudioSpace. Create something great.", 20, 230);
  doc.save(`StudioSpace-Invoice-${String(b._id).slice(-8)}.pdf`);
}
