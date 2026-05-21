// Configurar PDF.js
if (typeof pdfjsLib !== 'undefined') {
    pdfjsLib.GlobalWorkerOptions.workerSrc = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js';
}

// ========================================
// PDF VIEWER CLASS
// ========================================

class PDFViewer {
    constructor(options = {}) {
        this.pdfFile = options.pdfFile || 'REVISTA UX WAVE V14.pdf';
        this.canvasId = options.canvasId || 'pdf-render';
        this.currentPage = 1;
        this.totalPages = 0;
        this.pdf = null;
        this.scale = options.scale || 1.5;
        this.minScale = 0.5;
        this.maxScale = 3;
        this.init();
    }

    async init() {
        try {
            // Cargar PDF desde CDN o local
            const pdfUrl = this.calculatePdfUrl();
            this.pdf = await pdfjsLib.getDocument(pdfUrl).promise;
            this.totalPages = this.pdf.numPages;
            
            // Actualizar UI
            document.getElementById('pageCount').textContent = this.totalPages;
            
            // Configurar event listeners
            this.setupEventListeners();
            
            // Renderizar primera página
            await this.renderPage(1);
        } catch (error) {
            console.error('Error al cargar el PDF:', error);
            this.showError('Error al cargar el PDF. Por favor, intenta más tarde.');
        }
    }

    calculatePdfUrl() {
        // Cargar PDF local de la carpeta del proyecto
        return './' + this.pdfFile;
    }

    setupEventListeners() {
        const prevBtn = document.getElementById('prevPage');
        const nextBtn = document.getElementById('nextPage');
        const zoomInBtn = document.getElementById('zoomIn');
        const zoomOutBtn = document.getElementById('zoomOut');
        const downloadBtn = document.getElementById('downloadPdfButton') || document.getElementById('downloadPdf');
        const printBtn = document.getElementById('printPdf');

        if (prevBtn) prevBtn.addEventListener('click', () => this.previousPage());
        if (nextBtn) nextBtn.addEventListener('click', () => this.nextPage());
        if (zoomInBtn) zoomInBtn.addEventListener('click', () => this.zoomIn());
        if (zoomOutBtn) zoomOutBtn.addEventListener('click', () => this.zoomOut());
        if (downloadBtn) downloadBtn.addEventListener('click', () => this.downloadPdf());
        if (printBtn) printBtn.addEventListener('click', () => this.printPdf());

        // Teclado
        document.addEventListener('keydown', (e) => {
            if (e.key === 'ArrowLeft') this.previousPage();
            if (e.key === 'ArrowRight') this.nextPage();
        });
    }

    async renderPage(pageNum) {
        try {
            if (pageNum < 1 || pageNum > this.totalPages) {
                this.showError('Número de página inválido');
                return;
            }

            this.currentPage = pageNum;
            const page = await this.pdf.getPage(pageNum);
            const canvas = document.getElementById(this.canvasId);
            const context = canvas.getContext('2d');

            const viewport = page.getViewport({ scale: this.scale });
            canvas.width = viewport.width;
            canvas.height = viewport.height;

            const renderContext = {
                canvases: canvas,
                context: context,
                viewport: viewport
            };

            await page.render(renderContext).promise;

            // Actualizar UI
            document.getElementById('pageNum').textContent = pageNum;
            this.updateButtonStates();
        } catch (error) {
            console.error('Error al renderizar página:', error);
        }
    }

    updateButtonStates() {
        const prevBtn = document.getElementById('prevPage');
        const nextBtn = document.getElementById('nextPage');
        
        if (prevBtn) prevBtn.disabled = this.currentPage === 1;
        if (nextBtn) nextBtn.disabled = this.currentPage === this.totalPages;
    }

    async nextPage() {
        if (this.currentPage < this.totalPages) {
            await this.renderPage(this.currentPage + 1);
        }
    }

    async previousPage() {
        if (this.currentPage > 1) {
            await this.renderPage(this.currentPage - 1);
        }
    }

    async zoomIn() {
        if (this.scale < this.maxScale) {
            this.scale += 0.2;
            this.updateScaleDisplay();
            await this.renderPage(this.currentPage);
        }
    }

    async zoomOut() {
        if (this.scale > this.minScale) {
            this.scale -= 0.2;
            this.updateScaleDisplay();
            await this.renderPage(this.currentPage);
        }
    }

    updateScaleDisplay() {
        const scaleValue = document.getElementById('scaleValue');
        if (scaleValue) {
            scaleValue.textContent = Math.round(this.scale * 100 / 1.5) + '%';
        }
    }

    async downloadPdf() {
        try {
            // Descargar el PDF original
            const pdfUrl = this.calculatePdfUrl();
            const link = document.createElement('a');
            link.href = pdfUrl;
            link.download = 'REVISTA UX WAVE V14.pdf';
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
            
            showNotification('Descarga iniciada', 'success');
        } catch (error) {
            console.error('Error al descargar:', error);
            showNotification('Error al descargar el PDF', 'error');
        }
    }

    async printPdf() {
        try {
            const canvas = document.getElementById(this.canvasId);
            const image = canvas.toDataURL('image/png');
            
            const printWindow = window.open('', '', 'width=800,height=600');
            printWindow.document.write(`
                <html>
                    <head>
                        <title>UXWAVE - Revista Edición 01</title>
                    </head>
                    <body style="margin: 0; padding: 0;">
                        <img src="${image}" style="width: 100%; height: auto;">
                    </body>
                </html>
            `);
            printWindow.document.close();
            printWindow.print();
        } catch (error) {
            console.error('Error al imprimir:', error);
            showNotification('Error al imprimir', 'error');
        }
    }

    showError(message) {
        const canvas = document.getElementById(this.canvasId);
        if (canvas) {
            canvas.parentElement.innerHTML = `
                <div style="
                    padding: 3rem;
                    text-align: center;
                    color: #ccc;
                    background: rgba(193, 114, 132, 0.1);
                    border-radius: 12px;
                ">
                    <h3>⚠️ ${message}</h3>
                    <p>Por favor, intenta recargar la página</p>
                </div>
            `;
        }
    }
}

// Inicializar cuando el DOM esté listo
document.addEventListener('DOMContentLoaded', () => {
    if (typeof pdfjsLib !== 'undefined') {
        window.pdfViewer = new PDFViewer({
            pdfFile: 'REVISTA UX WAVE V14.pdf',
            canvasId: 'pdf-render',
            scale: 1.5
        });
    }
});
