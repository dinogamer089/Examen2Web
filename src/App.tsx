import { useRef } from 'react';
import { jsPDF } from 'jspdf';
import html2canvas from 'html2canvas';
import { useUserStore } from './store/useUserStore';
import { UserForm } from './components/UserForm';
import { Curriculum, Gafete } from './components/Documents';
import { Award, FileText, Smartphone } from 'lucide-react';

function App() {
  const cvRef = useRef<HTMLDivElement>(null);
  const badgeRef = useRef<HTMLDivElement>(null);
  const { userData } = useUserStore();
  const isFormComplete = [
    userData.fullName,
    userData.career,
    userData.email,
    userData.phone,
    userData.bio,
  ].every((value) => value.trim() !== '');

  const renderElementToCanvas = async (element: HTMLDivElement) => {
    const width = element.offsetWidth;
    const height = element.offsetHeight;
    const clone = element.cloneNode(true) as HTMLDivElement;
    clone.style.position = 'absolute';
    clone.style.left = '-9999px';
    clone.style.top = '0';
    clone.style.transform = 'none';
    clone.style.transformOrigin = 'top left';
    clone.style.opacity = '1';
    clone.style.pointerEvents = 'none';
    clone.style.zIndex = '9999';
    clone.style.visibility = 'visible';
    clone.style.width = `${width}px`;
    clone.style.height = `${height}px`;

    document.body.appendChild(clone);
    const canvas = await html2canvas(clone, {
      scale: 3,
      backgroundColor: '#ffffff',
      useCORS: true,
      width,
      height,
      scrollX: 0,
      scrollY: 0,
    });
    document.body.removeChild(clone);

    return canvas;
  };

  const savePdfFromCanvas = (canvas: HTMLCanvasElement, filename: string, pdfConfig: { unit: 'mm' | 'pt' | 'px'; format: string | number[]; orientation: 'portrait' | 'landscape' }) => {
    const imgData = canvas.toDataURL('image/png');
    const pdf = new jsPDF({
      unit: pdfConfig.unit,
      format: pdfConfig.format,
      orientation: pdfConfig.orientation,
    });

    const pageWidth = pdf.internal.pageSize.getWidth();
    const pageHeight = pdf.internal.pageSize.getHeight();
    const imgProps = pdf.getImageProperties(imgData);
    const ratio = imgProps.width / imgProps.height;

    let imgWidth = pageWidth;
    let imgHeight = imgWidth / ratio;
    if (imgHeight > pageHeight) {
      imgHeight = pageHeight;
      imgWidth = imgHeight * ratio;
    }

    const x = (pageWidth - imgWidth) / 2;
    const y = (pageHeight - imgHeight) / 2;

    pdf.addImage(imgData, 'PNG', x, y, imgWidth, imgHeight);
    pdf.save(filename);
  };

  const downloadCV = async () => {
    if (!cvRef.current) return;
    const canvas = await renderElementToCanvas(cvRef.current);
    savePdfFromCanvas(canvas, 'cv-uabc.pdf', { unit: 'mm', format: 'a4', orientation: 'portrait' });
  };

  const downloadBadge = async () => {
    if (!badgeRef.current) return;
    const canvas = await renderElementToCanvas(badgeRef.current);
    savePdfFromCanvas(canvas, 'gafete-uabc.pdf', { unit: 'mm', format: [85, 55], orientation: 'landscape' });
  };

  return (
    <div className="min-h-screen bg-slate-50 font-sans flex flex-col items-center pb-12">
      <header className="w-full bg-emerald-950 shadow-lg border-b-4 border-amber-500 mb-10">
        <div className="max-w-5xl mx-auto py-8 text-center px-4">
          <h1 className="text-4xl font-extrabold text-white tracking-wide uppercase">Generador de Documentos UABC</h1>
          <p className="text-amber-400 mt-2 text-lg font-medium tracking-widest">Examen 2</p>
        </div>
      </header>

      <main className="w-full max-w-6xl px-4 flex flex-col lg:flex-row gap-12 justify-center items-start">
        
        <div className="w-full lg:w-1/2 flex flex-col gap-8 items-center">
          <UserForm />
          
          <div className="w-full max-w-md bg-emerald-900 text-amber-50 p-6 rounded-2xl shadow-xl border border-emerald-700">
            <div className="flex items-center justify-center gap-2 mb-4">
              <Award className="text-amber-400" size={28} />
              <h2 className="text-2xl font-bold text-center text-amber-400">Acerca de UABC Docs</h2>
            </div>
            <p className="text-emerald-100 text-sm text-center leading-relaxed">
              Esta aplicación utiliza un <strong>Store Global</strong> con Zustand para sincronizar 
              datos en tiempo real entre múltiples formatos de salida.
            </p>
            <div className="mt-6 flex items-center justify-center gap-4 border-t border-emerald-700/50 pt-4">
              <div className="h-12 w-12 rounded-full bg-amber-500 text-emerald-950 flex items-center justify-center font-black text-lg shadow-inner">
                JA
              </div>
              <div className="text-left">
                <p className="text-xs font-bold uppercase text-amber-400 tracking-wider">Desarrollador</p>
                <p className="text-sm font-medium">Ingeniería en Sistemas - UABC</p>
              </div>
            </div>
          </div>
        </div>

        <div className="w-full lg:w-1/2 flex flex-col items-center gap-8">
          <div className="flex flex-wrap justify-center gap-4 w-full">
            <button
              onClick={downloadCV}
              disabled={!isFormComplete}
              className={`flex items-center justify-center gap-2 px-6 py-3 rounded-xl transition shadow-md font-bold w-48 ${isFormComplete ? 'bg-emerald-700 text-white hover:bg-emerald-800' : 'bg-slate-300 text-slate-500 cursor-not-allowed'}`}
            >
              <FileText size={20} /> Imprimir CV
            </button>
            <button
              onClick={downloadBadge}
              disabled={!isFormComplete}
              className={`flex items-center justify-center gap-2 px-6 py-3 rounded-xl transition shadow-md font-bold w-48 ${isFormComplete ? 'bg-amber-500 text-emerald-950 hover:bg-amber-600' : 'bg-slate-300 text-slate-500 cursor-not-allowed'}`}
            >
              <Smartphone size={20} /> Imprimir Gafete
            </button>
          </div>
          {!isFormComplete && (
            <p className="text-sm text-amber-700 mt-3 text-center">
              Debes completar todos los campos antes de imprimir el CV o el gafete.
            </p>
          )}

          <div className="flex flex-col items-center bg-white p-8 rounded-3xl shadow-2xl border border-slate-200 w-full max-w-lg overflow-hidden">
            <h3 className="text-lg font-bold text-slate-400 mb-4 uppercase tracking-widest">Vista Previa</h3>
            <div className="transform scale-[0.45] origin-top border shadow-sm">
              <Curriculum ref={cvRef} />
            </div>
            <div className="mt-[-350px]">
               <Gafete ref={badgeRef} />
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

export default App;