import { Phone, MessageCircle } from 'lucide-react';
import { SITE_INFO } from '../constants';

export default function StickyFooter() {
    return (
        <footer className="fixed bottom-0 left-0 right-0 z-[1000] flex bg-white/90 backdrop-blur-md shadow-[0_-4px_24px_rgba(0,0,0,0.12)] border-t border-gray-100 lg:bottom-10 lg:right-8 lg:left-auto lg:translate-x-0 lg:flex-col lg:gap-4 lg:bg-transparent lg:shadow-none lg:border-t-0 lg:max-w-fit">
            {/* LINE Button */}
            <a
                href={SITE_INFO.lineUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 flex items-center justify-center gap-2 md:gap-3 min-h-[68px] md:min-h-[72px] lg:min-h-[56px] lg:px-6 lg:rounded-2xl bg-gradient-to-br from-[#2E7D32] to-[#1B5E20] hover:from-[#1B5E20] hover:to-[#145214] text-white text-base md:text-lg font-bold tracking-wide transition-all duration-300 relative overflow-hidden group shadow-lg hover:shadow-xl hover:-translate-y-1 active:translate-y-0"
            >
                <MessageCircle size={22} className="md:w-6 md:h-6" />
                <span>加 LINE 預約</span>

                {/* Shine effect */}
                <div className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 bg-gradient-to-r from-transparent via-white/20 to-transparent" />
            </a>

            {/* Phone Button */}
            <a
                href={`tel:${SITE_INFO.phone.replace(/-/g, '')}`}
                className="flex-1 flex items-center justify-center gap-2 md:gap-3 min-h-[68px] md:min-h-[72px] lg:min-h-[56px] lg:px-6 lg:rounded-2xl bg-gradient-to-br from-[#1565C0] to-[#0D47A1] hover:from-[#0D47A1] hover:to-[#082F5A] text-white text-base md:text-lg font-bold tracking-wide transition-all duration-300 relative overflow-hidden group shadow-lg hover:shadow-xl hover:-translate-y-1 active:translate-y-0"
            >
                <Phone size={22} className="md:w-6 md:h-6" />
                <span>一鍵撥號</span>

                {/* Shine effect */}
                <div className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 bg-gradient-to-r from-transparent via-white/20 to-transparent" />
            </a>
        </footer>
    );
}
