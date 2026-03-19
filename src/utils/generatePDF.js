import html2canvas from 'html2canvas'
import jsPDF from 'jspdf'

export async function generatePDF(elementId, filename = 'invoice') {
  const el = document.getElementById(elementId)
  if (!el) return

  const canvas = await html2canvas(el, {
    scale: 2,
    useCORS: true,
    backgroundColor: '#ffffff',
    logging: false,
  })

  const imgData = canvas.toDataURL('image/png')
  const pdf = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' })
  const pw = pdf.internal.pageSize.getWidth()
  const ratio = Math.min(pw / canvas.width, pdf.internal.pageSize.getHeight() / canvas.height)
  const x = (pw - canvas.width * ratio) / 2

  pdf.addImage(imgData, 'PNG', x, 0, canvas.width * ratio, canvas.height * ratio)
  pdf.save(`${filename}.pdf`)
}
