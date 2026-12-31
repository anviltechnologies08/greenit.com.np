import { useRef, useState } from 'react';
import { Camera, Quote, Trash2, Upload, UserRound } from 'lucide-react';
import {
  DIRECTORS_MESSAGE,
  DIRECTOR_PROFILES,
  type DirectorProfile,
} from '../data/greenItContent';

const STORAGE_KEY = 'greenit-director-photos-v1';
const MAX_UPLOAD_BYTES = 10 * 1024 * 1024; // 10 MB source image cap

type StoredPhotosMap = Record<string, string>;

function loadStoredPhotos(): StoredPhotosMap {
  if (typeof window === 'undefined') return {};
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw) as unknown;
    if (parsed && typeof parsed === 'object') {
      return parsed as StoredPhotosMap;
    }
    return {};
  } catch {
    return {};
  }
}

function saveStoredPhotos(next: StoredPhotosMap) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  } catch {
    // Ignore storage quota errors cleanly while preserving in-memory preview
  }
}

/**
 * Downscales an uploaded portrait image to a crisp web-ready JPEG data URL
 * so localStorage persistence stays lightweight and responsive.
 */
function compressPortraitFile(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Unable to read the selected photo.'));
    reader.onload = () => {
      const dataUrl = typeof reader.result === 'string' ? reader.result : '';
      if (!dataUrl) {
        reject(new Error('Empty image data.'));
        return;
      }

      const img = new Image();
      img.onload = () => {
        const maxEdge = 720;
        const scale = Math.min(1, maxEdge / Math.max(img.width, img.height));
        const width = Math.max(1, Math.round(img.width * scale));
        const height = Math.max(1, Math.round(img.height * scale));

        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          resolve(dataUrl);
          return;
        }
        ctx.fillStyle = '#F2F7F4';
        ctx.fillRect(0, 0, width, height);
        ctx.drawImage(img, 0, 0, width, height);
        resolve(canvas.toDataURL('image/jpeg', 0.86));
      };
      img.onerror = () => reject(new Error('Unsupported or corrupted image file.'));
      img.src = dataUrl;
    };
    reader.readAsDataURL(file);
  });
}

interface DirectorPortraitCardProps {
  director: DirectorProfile;
  photoSrc?: string;
  onUpload: (directorId: string, file: File) => void;
  onRemove: (directorId: string) => void;
}

function DirectorPortraitCard({
  director,
  photoSrc,
  onUpload,
  onRemove,
}: DirectorPortraitCardProps) {
  const inputRef = useRef<HTMLInputElement | null>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      onUpload(director.id, file);
    }
    e.target.value = '';
  };

  return (
    <figure className="flex flex-col overflow-hidden rounded-2xl border border-[#DCE5E0] bg-white">
      <div className="relative aspect-[4/5] w-full overflow-hidden bg-gradient-to-b from-[#EDF6F1] to-[#E2EEE8]">
        {photoSrc ? (
          <img
            src={photoSrc}
            alt={`${director.role} — Green IT Solutions Pvt. Ltd.`}
            referrerPolicy="no-referrer"
            className="h-full w-full object-cover object-top"
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center px-5 text-center">
            <span className="flex h-20 w-20 items-center justify-center rounded-full border border-[#C6DCD1] bg-white/90 text-[#057A55] shadow-xs">
              <UserRound className="h-9 w-9" aria-hidden="true" />
            </span>
            <p className="mt-4 font-display text-sm font-bold text-[#0E1714]">
              {director.role}
            </p>
            <p className="mt-1 text-xs leading-relaxed text-[#5E7068]">
              Director portrait ready for upload
            </p>
            <button
              type="button"
              onClick={() => inputRef.current?.click()}
              className="mt-4 inline-flex min-h-[40px] items-center justify-center gap-1.5 rounded-lg border border-[#057A55]/40 bg-white px-4 py-2 text-xs font-semibold text-[#057A55] transition-colors hover:bg-[#057A55] hover:text-white whitespace-nowrap cursor-pointer"
            >
              <Upload className="h-3.5 w-3.5" aria-hidden="true" />
              Upload Photo
            </button>
          </div>
        )}

        <input
          ref={inputRef}
          type="file"
          accept="image/png,image/jpeg,image/webp"
          aria-label={`Upload portrait photo for ${director.role}`}
          onChange={handleFileChange}
          className="sr-only"
        />
      </div>

      <figcaption className="flex flex-1 flex-col justify-between gap-3 border-t border-[#E6ECE9] bg-white p-4">
        <div>
          <p className="font-display text-sm font-bold text-[#0E1714]">
            {director.role}
          </p>
          <p className="mt-0.5 text-xs text-[#5E7068]">
            {director.department}
          </p>
        </div>

        <div className="flex items-center justify-between gap-2 border-t border-[#EFF4F1] pt-3">
          <button
            type="button"
            onClick={() => inputRef.current?.click()}
            className="inline-flex min-h-[34px] items-center gap-1.5 text-xs font-semibold text-[#057A55] transition-colors hover:text-[#046C4E] whitespace-nowrap cursor-pointer"
          >
            <Camera className="h-3.5 w-3.5" aria-hidden="true" />
            {photoSrc ? 'Replace Photo' : 'Add Photo'}
          </button>

          {photoSrc && (
            <button
              type="button"
              onClick={() => onRemove(director.id)}
              aria-label={`Remove photo for ${director.role}`}
              className="inline-flex min-h-[34px] items-center gap-1 text-xs font-medium text-[#5E7068] transition-colors hover:text-red-700 whitespace-nowrap cursor-pointer"
            >
              <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
              Remove
            </button>
          )}
        </div>
      </figcaption>
    </figure>
  );
}

export function DirectorsMessageSection() {
  const [photos, setPhotos] = useState<StoredPhotosMap>(loadStoredPhotos);
  const [uploadError, setUploadError] = useState<string | null>(null);

  const handleUploadPhoto = async (directorId: string, file: File) => {
    setUploadError(null);
    if (!file.type.startsWith('image/')) {
      setUploadError('Please select a valid PNG, JPG, or WebP image file.');
      return;
    }
    if (file.size > MAX_UPLOAD_BYTES) {
      setUploadError('Please choose an image smaller than 10 MB.');
      return;
    }

    try {
      const compressed = await compressPortraitFile(file);
      setPhotos((prev) => {
        const next = { ...prev, [directorId]: compressed };
        saveStoredPhotos(next);
        return next;
      });
    } catch (err) {
      setUploadError(
        err instanceof Error ? err.message : 'Unable to process the selected photo.'
      );
    }
  };

  const handleRemovePhoto = (directorId: string) => {
    setUploadError(null);
    setPhotos((prev) => {
      const next = { ...prev };
      delete next[directorId];
      saveStoredPhotos(next);
      return next;
    });
  };

  return (
    <section
      id="directors-message"
      aria-labelledby="directors-message-heading"
      className="border-t border-[#E2E8E5] bg-white py-14 sm:py-16 lg:py-20"
    >
      <div className="mx-auto max-w-7xl 2xl:max-w-[1440px] px-4 sm:px-8 lg:px-10 xl:px-12">
        <div className="max-w-2xl space-y-2.5">
          <p className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#057A55]">
            <Quote className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{DIRECTORS_MESSAGE.eyebrow}</span>
          </p>
          <h2
            id="directors-message-heading"
            className="font-display text-3xl font-bold tracking-tight text-[#0E1714] sm:text-4xl"
          >
            {DIRECTORS_MESSAGE.title}
          </h2>
        </div>

        <div className="mt-8 sm:mt-10 grid gap-8 lg:grid-cols-12 lg:items-start lg:gap-10">
          {/* Left 5 Columns: Director Portrait Slots with Instant Photo Upload */}
          <div className="lg:col-span-5 space-y-4">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {DIRECTOR_PROFILES.map((director) => (
                <DirectorPortraitCard
                  key={director.id}
                  director={director}
                  photoSrc={photos[director.id]}
                  onUpload={handleUploadPhoto}
                  onRemove={handleRemovePhoto}
                />
              ))}
            </div>
            {uploadError && (
              <p
                role="alert"
                className="rounded-lg border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs font-medium text-red-700"
              >
                {uploadError}
              </p>
            )}
          </div>

          {/* Right 7 Columns: Executive Letter from the Board of Directors */}
          <div className="lg:col-span-7 rounded-2xl border border-[#DCE5E0] bg-[#F8FAF9] p-6 sm:p-8 lg:p-10 space-y-6">
            <div className="flex items-start gap-3.5">
              <span className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#E6F4EE] text-[#057A55]">
                <Quote className="h-5 w-5" aria-hidden="true" />
              </span>
              <blockquote className="font-display text-lg sm:text-xl font-bold leading-snug text-[#0E1714]">
                “{DIRECTORS_MESSAGE.leadQuote}”
              </blockquote>
            </div>

            <div className="space-y-4 text-sm leading-relaxed text-[#3D4E47] sm:text-[15px]">
              {DIRECTORS_MESSAGE.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>

            <div className="border-t border-[#DCE5E0] pt-5 space-y-1">
              <p className="text-xs font-medium text-[#5E7068]">
                {DIRECTORS_MESSAGE.signOff}
              </p>
              <p className="font-display text-base font-bold text-[#0E1714]">
                {DIRECTORS_MESSAGE.signatureTitle}
              </p>
              <p className="text-xs text-[#4A5B54]">
                {DIRECTORS_MESSAGE.signatureOrg}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
