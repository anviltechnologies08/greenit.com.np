import { COMPANY_INFO } from '../data/greenItContent';
import { buildWhatsAppUrl } from '../utils/siteLogic';

interface WhatsAppIconProps {
  className?: string;
}

export function WhatsAppIcon({ className = 'h-6 w-6' }: WhatsAppIconProps) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M16.01 3.2c-7.07 0-12.81 5.74-12.81 12.81 0 2.26.59 4.46 1.71 6.4L3.1 28.9l6.65-1.74a12.77 12.77 0 0 0 6.26 1.63h.01c7.06 0 12.8-5.74 12.8-12.81 0-3.42-1.33-6.64-3.75-9.05A12.72 12.72 0 0 0 16.01 3.2Zm0 23.43h-.01a10.6 10.6 0 0 1-5.41-1.48l-.39-.23-3.95 1.03 1.05-3.85-.25-.4a10.6 10.6 0 0 1-1.63-5.69c0-5.87 4.78-10.65 10.65-10.65 2.84 0 5.52 1.11 7.53 3.12a10.58 10.58 0 0 1 3.12 7.53c0 5.88-4.78 10.62-10.71 10.62Zm5.84-7.97c-.32-.16-1.9-.94-2.19-1.05-.3-.11-.51-.16-.73.16-.21.32-.83 1.05-1.02 1.26-.19.22-.37.24-.69.08-.32-.16-1.35-.5-2.58-1.59-.95-.85-1.6-1.9-1.79-2.22-.19-.32-.02-.49.14-.65.14-.14.32-.37.48-.56.16-.19.21-.32.32-.54.11-.21.05-.4-.03-.56-.08-.16-.73-1.75-1-2.39-.26-.63-.53-.54-.73-.55h-.62c-.21 0-.56.08-.86.4-.3.32-1.13 1.1-1.13 2.68 0 1.58 1.16 3.11 1.32 3.33.16.21 2.28 3.48 5.52 4.88.77.33 1.37.53 1.84.68.77.25 1.48.21 2.04.13.62-.09 1.9-.78 2.17-1.53.27-.75.27-1.4.19-1.53-.08-.14-.3-.22-.62-.38Z" />
    </svg>
  );
}

interface WhatsAppFloatingButtonProps {
  contextLabel?: string;
}

export function WhatsAppFloatingButton({ contextLabel }: WhatsAppFloatingButtonProps) {
  const message = contextLabel
    ? `Hello Green IT Solutions, I would like to inquire about ${contextLabel}.`
    : COMPANY_INFO.whatsappDefaultMessage;

  const href = buildWhatsAppUrl(COMPANY_INFO.whatsappNumber, message);

  return (
    <div className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-40">
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with Green IT Solutions on WhatsApp"
        data-testid="whatsapp-floating-link"
        className="group relative inline-flex h-[52px] w-[52px] sm:h-14 sm:w-14 items-center justify-center rounded-full bg-[#1EBE5D] text-white shadow-lg shadow-[#0E1714]/15 ring-1 ring-black/5 transition-transform duration-150 ease-out hover:-translate-y-0.5 hover:bg-[#16A34A] active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#057A55]"
      >
        <span
          aria-hidden="true"
          className="pointer-events-none absolute right-[calc(100%+12px)] hidden sm:inline-flex items-center whitespace-nowrap rounded-lg border border-[#DCE5E0] bg-white px-3 py-1.5 text-xs font-semibold text-[#0E1714] shadow-md opacity-0 translate-x-1 transition-all duration-150 group-hover:opacity-100 group-hover:translate-x-0 group-focus-visible:opacity-100 group-focus-visible:translate-x-0"
        >
          Chat on WhatsApp
        </span>
        <WhatsAppIcon className="h-7 w-7 sm:h-[30px] sm:w-[30px]" />
      </a>
    </div>
  );
}
