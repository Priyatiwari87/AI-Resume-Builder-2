import html2pdf from "html2pdf.js";

export async function exportResumeToPDF(elementId: string, fileName: string = "resume.pdf") {
  if (typeof window === "undefined") return false;

  const element = document.getElementById(elementId);
  if (!element) return false;

  const opt = {
    margin: 0.5,
    filename: fileName,
    image: { type: "jpeg", quality: 0.98 },
    html2canvas: { scale: 2 },
    jsPDF: { unit: "in", format: "a4", orientation: "portrait" },
  };

  try {
    await html2pdf().set(opt as any).from(element).save();
    return true;
  } catch (error) {
    console.error("PDF export failed", error);
    const printWindow = window.open("", "_blank", "width=800,height=1000");
    if (printWindow) {
      printWindow.document.write(`<html><head><title>${fileName}</title></head><body>${element.outerHTML}</body></html>`);
      printWindow.document.close();
      printWindow.focus();
      printWindow.print();
      printWindow.close();
    }
    return false;
  }
}
