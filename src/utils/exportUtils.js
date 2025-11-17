// Export utilities for different formats

/**
 * Export template as PDF
 */
export const exportAsPDF = async (elementSelector, filename = 'template') => {
  try {
    const html2canvas = (await import('html2canvas')).default;
    const { jsPDF } = await import('jspdf');

    const element = document.querySelector(elementSelector);
    if (!element) {
      throw new Error('Template element not found');
    }

    const canvas = await html2canvas(element, {
      scale: 2,
      useCORS: true,
      logging: false,
      backgroundColor: '#ffffff',
    });

    const imgData = canvas.toDataURL('image/png');
    const pdf = new jsPDF({
      orientation: 'portrait',
      unit: 'mm',
      format: 'a4',
    });

    const pdfWidth = pdf.internal.pageSize.getWidth();
    const pdfHeight = pdf.internal.pageSize.getHeight();
    const canvasWidth = canvas.width;
    const canvasHeight = canvas.height;
    const ratio = Math.min(pdfWidth / canvasWidth, pdfHeight / canvasHeight);

    const scaledWidth = canvasWidth * ratio;
    const scaledHeight = canvasHeight * ratio;
    const offsetX = (pdfWidth - scaledWidth) / 2;
    const offsetY = (pdfHeight - scaledHeight) / 2;

    pdf.addImage(imgData, 'PNG', offsetX, offsetY, scaledWidth, scaledHeight);
    pdf.save(`${filename}.pdf`);

    return { success: true };
  } catch (error) {
    console.error('Error exporting PDF:', error);
    return { success: false, error: error.message };
  }
};

/**
 * Export template as PNG
 */
export const exportAsPNG = async (elementSelector, filename = 'template', scale = 2) => {
  try {
    const html2canvas = (await import('html2canvas')).default;

    const element = document.querySelector(elementSelector);
    if (!element) {
      throw new Error('Template element not found');
    }

    const canvas = await html2canvas(element, {
      scale,
      useCORS: true,
      logging: false,
      backgroundColor: '#ffffff',
    });

    // Convert canvas to blob
    canvas.toBlob((blob) => {
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `${filename}.png`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
    }, 'image/png');

    return { success: true };
  } catch (error) {
    console.error('Error exporting PNG:', error);
    return { success: false, error: error.message };
  }
};

/**
 * Export template as SVG
 */
export const exportAsSVG = async (elementSelector, filename = 'template') => {
  try {
    const element = document.querySelector(elementSelector);
    if (!element) {
      throw new Error('Template element not found');
    }

    // Get computed styles
    const computedStyle = window.getComputedStyle(element);
    const width = element.offsetWidth;
    const height = element.offsetHeight;

    // Clone the element
    const clone = element.cloneNode(true);

    // Create SVG wrapper
    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('width', width);
    svg.setAttribute('height', height);
    svg.setAttribute('xmlns', 'http://www.w3.org/2000/svg');

    // Create foreignObject to embed HTML
    const foreignObject = document.createElementNS('http://www.w3.org/2000/svg', 'foreignObject');
    foreignObject.setAttribute('width', '100%');
    foreignObject.setAttribute('height', '100%');
    foreignObject.appendChild(clone);

    svg.appendChild(foreignObject);

    // Serialize SVG
    const serializer = new XMLSerializer();
    const svgString = serializer.serializeToString(svg);

    // Create blob and download
    const blob = new Blob([svgString], { type: 'image/svg+xml;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${filename}.svg`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);

    return { success: true };
  } catch (error) {
    console.error('Error exporting SVG:', error);
    return { success: false, error: error.message };
  }
};

/**
 * Copy template as image to clipboard
 */
export const copyToClipboard = async (elementSelector) => {
  try {
    const html2canvas = (await import('html2canvas')).default;

    const element = document.querySelector(elementSelector);
    if (!element) {
      throw new Error('Template element not found');
    }

    const canvas = await html2canvas(element, {
      scale: 2,
      useCORS: true,
      logging: false,
      backgroundColor: '#ffffff',
    });

    canvas.toBlob(async (blob) => {
      try {
        await navigator.clipboard.write([
          new ClipboardItem({
            'image/png': blob,
          }),
        ]);
      } catch (err) {
        throw new Error('Failed to copy to clipboard');
      }
    }, 'image/png');

    return { success: true };
  } catch (error) {
    console.error('Error copying to clipboard:', error);
    return { success: false, error: error.message };
  }
};
