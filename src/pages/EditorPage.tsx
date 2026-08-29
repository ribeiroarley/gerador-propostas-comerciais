import { useParams, useNavigate } from "@tanstack/react-router";
import { useProposals } from "../lib/store";
import { EditorPanel } from "../components/proposal/EditorPanel";
import { ProposalPreview } from "../components/proposal/ProposalPreview";
import { useState, useEffect } from "react";

export function EditorPage() {
  const { id } = useParams({ strict: false });
  const navigate = useNavigate();
  const proposal = useProposals(s => s.proposals[id as string]);
  
  const [isMobilePreview, setIsMobilePreview] = useState(false);
  const [isExporting, setIsExporting] = useState(false);

  useEffect(() => {
    if (!proposal && id) {
      navigate({ to: "/404" });
    }
  }, [proposal, id, navigate]);

  if (!proposal) return null;

  const handleExport = async () => {
    setIsExporting(true);
    try {
      const pages = Array.from(document.querySelectorAll<HTMLElement>(".a4-page"));
      document.body.classList.add("pdf-exporting");
      await document.fonts?.ready;
      
      // Allow DOM to update
      await new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r)));
      
      const { toPng } = await import("html-to-image");
      const { jsPDF } = await import("jspdf");
      
      const pdf = new jsPDF({ orientation: "portrait", unit: "mm", format: "a4", compress: true });
      
      for (let i = 0; i < pages.length; i++) {
        const dataUrl = await toPng(pages[i], {
          pixelRatio: 2.5,
          cacheBust: true,
          backgroundColor: getComputedStyle(pages[i]).backgroundColor,
        });
        
        if (i > 0) pdf.addPage("a4", "portrait");
        pdf.addImage(dataUrl, "PNG", 0, 0, 210, 297, undefined, "FAST");
      }
      
      const slug = (text: string) => text.toString().toLowerCase()
        .replace(/\s+/g, '-')
        .replace(/[^\w\-]+/g, '')
        .replace(/\-\-+/g, '-')
        .replace(/^-+/, '')
        .replace(/-+$/, '');

      pdf.save(`proposta-${slug(proposal.clientCompany || "cliente")}.pdf`);
    } catch (err) {
      console.error(err);
      alert("Não foi possível gerar o PDF, tente novamente.");
    } finally {
      document.body.classList.remove("pdf-exporting");
      setIsExporting(false);
    }
  };

  return (
    <div className="flex flex-col lg:flex-row h-screen bg-[var(--app-bg)] overflow-hidden">
      {/* Mobile Toggle */}
      <div className="lg:hidden flex items-center justify-center p-4 bg-[var(--paper)] border-b border-[var(--border-soft)] z-20 sticky top-0">
        <div className="bg-[var(--paper-2)] rounded-full p-1 flex">
          <button 
            onClick={() => setIsMobilePreview(false)} 
            className={`px-6 py-2 rounded-full text-sm font-bold transition-colors ${!isMobilePreview ? "bg-[var(--accent)] text-black" : "text-[var(--ink-dim)]"}`}
          >
            Editar
          </button>
          <button 
            onClick={() => setIsMobilePreview(true)} 
            className={`px-6 py-2 rounded-full text-sm font-bold transition-colors ${isMobilePreview ? "bg-[var(--accent)] text-black" : "text-[var(--ink-dim)]"}`}
          >
            Ver Preview
          </button>
        </div>
      </div>

      {/* Panels */}
      <div className={`w-full lg:w-auto h-full flex-shrink-0 ${isMobilePreview ? 'hidden lg:block' : 'block'}`}>
        <EditorPanel proposal={proposal} onExportPdf={handleExport} />
      </div>
      
      <div className={`flex-grow h-full overflow-y-auto overflow-x-auto ${!isMobilePreview ? 'hidden lg:block' : 'block'}`}>
        <div className="min-w-[210mm] min-h-full pb-32">
          <ProposalPreview p={proposal} />
        </div>
      </div>

      {/* Exporting Overlay */}
      {isExporting && (
        <div className="fixed inset-0 z-50 bg-[var(--app-bg)] flex flex-col items-center justify-center">
          <div className="animate-spin w-16 h-16 border-4 border-[var(--border-soft)] border-t-[var(--accent)] rounded-full mb-8"></div>
          <h2 className="text-3xl font-display font-bold mb-4">Gerando PDF</h2>
          <p className="text-[var(--ink-dim)] text-lg">Renderizando páginas com cores e fundos preservados...</p>
        </div>
      )}
    </div>
  );
}
