import { useState } from 'react';
import { Quote, UserRound } from 'lucide-react';
import {
  DIRECTORS_MESSAGE,
  DIRECTOR_PROFILES,
  type DirectorProfile,
} from '../data/greenItContent';

interface DirectorPortraitCardProps {
  director: DirectorProfile;
}

function DirectorPortraitCard({ director }: DirectorPortraitCardProps) {
  const [imageError, setImageError] = useState(false);

  return (
    <figure className="flex flex-col overflow-hidden rounded-2xl border border-[#DCE5E0] bg-white shadow-[0_14px_32px_-24px_rgba(14,23,20,0.2)]">
      <div className="relative aspect-[5/6] w-full overflow-hidden bg-[#EEF5F1]">
        {!imageError ? (
          <img
            src={director.photo}
            alt={`${director.name}, ${director.role} at Green IT Solutions Pvt. Ltd.`}
            referrerPolicy="no-referrer"
            loading="lazy"
            decoding="async"
            onError={() => setImageError(true)}
            className="h-full w-full object-cover object-top"
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center px-4 text-center">
            <span className="flex h-16 w-16 items-center justify-center rounded-full border border-[#C6DCD1] bg-white text-[#057A55]">
              <UserRound className="h-8 w-8" aria-hidden="true" />
            </span>
          </div>
        )}
      </div>

      <figcaption className="border-t border-[#E6ECE9] bg-white px-4 py-4">
        <p className="font-display text-base font-bold leading-snug text-[#0E1714]">
          {director.name}
        </p>
        <p className="mt-0.5 text-xs font-semibold text-[#057A55]">
          {director.role}
        </p>
      </figcaption>
    </figure>
  );
}

export function DirectorsMessageSection() {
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
          {/* Left 5 Columns: Executive Portraits */}
          <div className="lg:col-span-5 grid grid-cols-1 gap-5 sm:grid-cols-2">
            {DIRECTOR_PROFILES.map((director) => (
              <DirectorPortraitCard key={director.id} director={director} />
            ))}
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

            <div className="border-t border-[#DCE5E0] pt-5 space-y-3">
              <p className="text-xs font-medium text-[#5E7068]">
                {DIRECTORS_MESSAGE.signOff}
              </p>
              <div className="grid gap-3 sm:grid-cols-2">
                {DIRECTOR_PROFILES.map((director) => (
                  <div key={director.id}>
                    <p className="font-display text-sm font-bold text-[#0E1714]">
                      {director.name}
                    </p>
                    <p className="text-xs font-medium text-[#057A55]">
                      {director.role}
                    </p>
                  </div>
                ))}
              </div>
              <p className="pt-1 text-xs text-[#5E7068]">
                {DIRECTORS_MESSAGE.signatureOrg}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
