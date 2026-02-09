import { Download, X, ChevronLeft, ChevronRight, Newspaper } from 'lucide-react';
import { Dialog, DialogContent, DialogTrigger } from '@/components/ui/dialog';
import { useLanguage } from '@/contexts/LanguageContext';
import { useState } from 'react';

const epaperPages = [
  'https://images.unsplash.com/photo-1504711434969-e33886168f5c?w=800',
  'https://images.unsplash.com/photo-1495020689067-958852a7765e?w=800',
  'https://images.unsplash.com/photo-1586339949916-3e9457bef6d3?w=800',
];

export function EpaperDialog() {
  const { language } = useLanguage();
  const [currentPage, setCurrentPage] = useState(0);
  const [open, setOpen] = useState(false);

  const nextPage = () => {
    if (currentPage < epaperPages.length - 1) {
      setCurrentPage(currentPage + 1);
    }
  };

  const prevPage = () => {
    if (currentPage > 0) {
      setCurrentPage(currentPage - 1);
    }
  };

  const handleDownload = () => {
    const link = document.createElement('a');
    link.href = epaperPages[currentPage];
    link.download = `kanam-express-epaper-page-${currentPage + 1}.pdf`;
    link.click();
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
    <DialogTrigger asChild>
      <button className="flex items-center gap-1 sm:gap-2 px-2 sm:px-3 py-1.5 sm:py-2 text-xs sm:text-sm font-medium text-primary border border-primary rounded-full hover:bg-primary hover:text-primary-foreground transition-colors">
        <Newspaper className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
        <span className="hidden xs:inline">
          {language === 'en' ? 'ePaper' : 'ઈ-પેપર'}
        </span>
      </button>
    </DialogTrigger>
  
    <DialogContent className="sm:max-w-4xl max-h-[90vh] p-0 overflow-hidden [&>button]:hidden">
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b border-border bg-card">
        <h2 className="text-lg font-bold text-foreground">
          {language === 'en' ? 'Kanam Express ePaper' : 'કાનમ એક્સપ્રેસ ઈ-પેપર'}
        </h2>
  
        <div className="flex items-center gap-2 sm:gap-3">
          <button onClick={handleDownload} className="flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground rounded-lg">
            <Download className="w-4 h-4" />
            <span className="hidden sm:inline">
              {language === 'en' ? 'Download PDF' : 'PDF ડાઉનલોડ'}
            </span>
          </button>
  
          {/* ONLY cancel button */}
          <button
            onClick={() => setOpen(false)}
            className="w-9 h-9 flex items-center justify-center hover:bg-secondary rounded-full"
          >
            <X className="w-5 h-5 text-muted-foreground" />
          </button>
        </div>
      </div>

        {/* Paper Preview */}
        <div className="relative bg-secondary/50 p-4">
          <div className="relative aspect-[3/4] max-h-[60vh] mx-auto bg-card rounded-lg shadow-elevated overflow-hidden">
            <img
              src={epaperPages[currentPage]}
              alt={`Page ${currentPage + 1}`}
              className="w-full h-full object-cover"
            />
          </div>

          {/* Navigation */}
          <div className="flex items-center justify-center gap-4 mt-4">
            <button
              onClick={prevPage}
              disabled={currentPage === 0}
              className="p-2 bg-card rounded-full shadow hover:bg-secondary disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <span className="text-sm font-medium text-foreground">
              {language === 'en' ? 'Page' : 'પેજ'} {currentPage + 1} / {epaperPages.length}
            </span>
            <button
              onClick={nextPage}
              disabled={currentPage === epaperPages.length - 1}
              className="p-2 bg-card rounded-full shadow hover:bg-secondary disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Footer */}
        <div className="p-4 border-t border-border bg-card text-center">
  <p className="text-base text-foreground font-medium">
    {language === 'en'
      ? "Today's edition - February 9, 2026"
      : 'આજની આવૃત્તિ - ૯ ફેબ્રુઆરી ૨૦૨૬'}
  </p>
</div>

      </DialogContent>
    </Dialog>
  );
}
