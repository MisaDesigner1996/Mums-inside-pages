import { useState } from 'react';
import { X } from 'lucide-react';
import { Header } from './components/Header';
import { SkywalkCafeSection } from './components/SkywalkCafeSection';
import { BottomSections } from './components/BottomSections';
import type { ArticleCardItem, ClassifiedItem } from './data/siteData';

interface ModalState {
  title: string;
  body: string;
  image?: string;
  accent?: string;
}

export default function App() {
  const [modal, setModal] = useState<ModalState | null>(null);

  const openNotice = (title: string, message: string) => {
    setModal({ title, body: message, accent: '#a3cd39' });
  };

  const openArticle = (article: ArticleCardItem) => {
    setModal({
      title: article.title,
      body: article.fullText,
      image: article.image,
      accent: article.accentColor,
    });
  };

  const openClassified = (item: ClassifiedItem) => {
    setModal({
      title: item.category,
      body: `${item.title} — ${item.fullDescription}`,
      image: item.image,
      accent: '#a3cd39',
    });
  };

  return (
    <div id="top" className="min-h-screen w-full bg-[#ddf1e5] text-[#555555]">
      <Header onAction={openNotice} />
      <SkywalkCafeSection onAction={openNotice} />
      <BottomSections
        onAction={openNotice}
        onSelectArticle={openArticle}
        onSelectClassified={openClassified}
      />

      {/* Lightweight In-Page Dialog for Interactive Links & Previews */}
      {modal && (
        <div
          className="fixed inset-0 z-50 bg-black/45 flex items-center justify-center p-4"
          onClick={() => setModal(null)}
          role="dialog"
          aria-modal="true"
          aria-label={modal.title}
        >
          <div
            className="bg-white max-w-[460px] w-full overflow-hidden border-t-[5px]"
            style={{ borderTopColor: modal.accent ?? '#a3cd39' }}
            onClick={(e) => e.stopPropagation()}
          >
            {modal.image && (
              <div className="w-full h-[200px] overflow-hidden bg-[#f5f5f5]">
                <img
                  src={modal.image}
                  alt={modal.title}
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
            )}
            <div className="p-6">
              <div className="flex items-start justify-between gap-4">
                <h2 className="font-condensed text-[24px] font-medium text-[#333333] leading-tight">
                  {modal.title}
                </h2>
                <button
                  type="button"
                  aria-label="Close dialog"
                  onClick={() => setModal(null)}
                  className="text-[#888888] hover:text-[#cd0f41] transition-colors p-1 -mr-1 -mt-1"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <p className="mt-3 text-[15px] leading-[1.65] text-[#555555]">{modal.body}</p>
              <div className="mt-6 flex justify-end">
                <button
                  type="button"
                  onClick={() => setModal(null)}
                  className="bg-[#cd0f41] hover:bg-[#b10633] text-white font-condensed text-[16px] tracking-wide px-5 py-2 transition-colors"
                >
                  CLOSE
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
