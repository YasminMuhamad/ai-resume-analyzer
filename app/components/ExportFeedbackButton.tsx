import React, { useState } from 'react';
import html2canvasPro from 'html2canvas-pro';
import jsPDF from 'jspdf';

interface ExportButtonProps {
  feedback: any;
  companyName?: string;
}

const ExportFeedbackButton = ({ feedback, companyName }: ExportButtonProps) => {
  const [isExporting, setIsExporting] = useState(false);

  const handleExportPDF = async () => {
    setIsExporting(true);

    const element = document.getElementById('feedback-content');
    if (!element) {
      console.error("Target element '#feedback-content' not found.");
      setIsExporting(false);
      return;
    }

    const originalOverflow = element.style.overflow;
    const originalHeight = element.style.height;

    try {
      element.style.overflow = 'visible';
      element.style.height = 'auto';

      const canvas = await html2canvasPro(element, {
        scale: 3, // زيادة الجودة والدقة لإلغاء أي ضبابية
        useCORS: true,
        logging: false,
        backgroundColor: '#ffffff',
        windowWidth: document.documentElement.offsetWidth,
        onclone: (clonedDoc) => {
          const clonedElement = clonedDoc.getElementById('feedback-content');
          if (!clonedElement) return;

          // إضافة استايل إجباري للنسخة الملتقطة يضمن تحويل كل النصوص إلى ألوان داكنة
          const styleTag = clonedDoc.createElement('style');
          styleTag.innerHTML = `
            #feedback-content, #feedback-content * {
              color: #0f172a !important; /* لون داكن جداً وواضح */
              opacity: 1 !important;
              text-shadow: none !important;
              -webkit-font-smoothing: antialiased;
            }
            #feedback-content p, #feedback-content span {
              color: #1e293b !important;
            }
            /* الحفاظ على ألوان العناوين والتقييمات */
            #feedback-content h1, #feedback-content h2, #feedback-content h3, #feedback-content h4 {
              color: #0f172a !important;
              font-weight: 700 !important;
            }
          `;
          clonedDoc.head.appendChild(styleTag);
        },
      });

      element.style.overflow = originalOverflow;
      element.style.height = originalHeight;

      const imgData = canvas.toDataURL('image/png', 1.0); // استخدام PNG بدلاً من JPEG للحفاظ على حدة النصوص

      const pdf = new jsPDF('p', 'mm', 'a4');
      const pdfWidth = pdf.internal.pageSize.getWidth();
      const pdfHeight = pdf.internal.pageSize.getHeight();

      const imgHeight = (canvas.height * pdfWidth) / canvas.width;
      let heightLeft = imgHeight;
      let position = 0;

      pdf.addImage(imgData, 'PNG', 0, position, pdfWidth, imgHeight);
      heightLeft -= pdfHeight;

      while (heightLeft > 0) {
        position -= pdfHeight;
        pdf.addPage();
        pdf.addImage(imgData, 'PNG', 0, position, pdfWidth, imgHeight);
        heightLeft -= pdfHeight;
      }

      pdf.save(`Resume-Feedback-${companyName || 'Analysis'}.pdf`);
    } catch (error) {
      console.error('PDF Export Error:', error);
      element.style.overflow = originalOverflow;
      element.style.height = originalHeight;
    } finally {
      setIsExporting(false);
    }
  };

  return (
    <button
      onClick={handleExportPDF}
      disabled={isExporting}
      className="primary-button text-sm px-4 py-2 rounded-full font-semibold flex items-center gap-2 cursor-pointer disabled:opacity-50 transition-all hover:shadow-md"
    >
      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="2"
          d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
        />
      </svg>
      {isExporting ? 'Exporting...' : 'Export Feedback (PDF)'}
    </button>
  );
};

export default ExportFeedbackButton;