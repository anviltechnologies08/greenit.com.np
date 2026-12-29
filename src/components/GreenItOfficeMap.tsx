import { useEffect, useRef, useState } from 'react';
import {
  APIProvider,
  AdvancedMarker,
  InfoWindow,
  Map as GoogleMap,
  Pin,
  useAdvancedMarkerRef,
  useMapsLibrary,
} from '@vis.gl/react-google-maps';
import {
  Building2,
  Clock,
  ExternalLink,
  Loader2,
  MapPin,
  Navigation,
  Phone,
  ShieldAlert,
} from 'lucide-react';
import { COMPANY_INFO } from '../data/greenItContent';

interface ResolvedOfficeLocation {
  lat: number;
  lng: number;
  formattedAddress: string;
  googleMapsURI: string;
}

const OFFICE_SEARCH_QUERIES = [
  'Adarsha Nagar, Naya Naikap, Kathmandu, Nepal',
  'Naya Naikap, Kathmandu, Nepal',
] as const;

function isQuotaError(error: unknown): boolean {
  const message = error instanceof Error ? error.message : String(error ?? '');
  return (
    message.includes('RESOURCE_EXHAUSTED') ||
    message.includes('OVER_QUERY_LIMIT') ||
    message.includes('429') ||
    message.includes('QuotaExceeded')
  );
}

function KathmanduOfficeMapCanvas() {
  const placesLib = useMapsLibrary('places');
  const [markerRef, marker] = useAdvancedMarkerRef();
  const [location, setLocation] = useState<ResolvedOfficeLocation | null>(null);
  const [status, setStatus] = useState<'loading' | 'ready' | 'error'>('loading');
  const [infoOpen, setInfoOpen] = useState(true);

  const inFlightRef = useRef(false);
  const resolvedOnceRef = useRef(false);

  useEffect(() => {
    if (!placesLib || inFlightRef.current || resolvedOnceRef.current) {
      return;
    }

    let cancelled = false;
    inFlightRef.current = true;

    async function resolveOfficePlace() {
      try {
        for (const textQuery of OFFICE_SEARCH_QUERIES) {
          const response = await placesLib!.Place.searchByText({
            textQuery,
            fields: ['displayName', 'formattedAddress', 'location', 'googleMapsURI'],
            maxResultCount: 1,
            region: 'NP',
            language: 'en',
          });

          const match = response?.places?.[0];
          const placeLoc = match?.location;

          if (match && placeLoc) {
            const lat = typeof placeLoc.lat === 'function' ? placeLoc.lat() : Number(placeLoc.lat);
            const lng = typeof placeLoc.lng === 'function' ? placeLoc.lng() : Number(placeLoc.lng);

            if (!cancelled && Number.isFinite(lat) && Number.isFinite(lng)) {
              resolvedOnceRef.current = true;
              setLocation({
                lat,
                lng,
                formattedAddress: match.formattedAddress || COMPANY_INFO.address,
                googleMapsURI:
                  match.googleMapsURI ||
                  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(COMPANY_INFO.address)}`,
              });
              setStatus('ready');
              return;
            }
          }
        }

        if (!cancelled) {
          resolvedOnceRef.current = true;
          setStatus('error');
        }
      } catch (err) {
        if (isQuotaError(err)) {
          window.dispatchEvent(new CustomEvent('gmp-quota-exceeded'));
        }
        if (!cancelled) {
          resolvedOnceRef.current = true;
          setStatus('error');
        }
      } finally {
        inFlightRef.current = false;
      }
    }

    void resolveOfficePlace();

    return () => {
      cancelled = true;
    };
  }, [placesLib]);

  const fallbackMapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    `Green IT Solutions Pvt. Ltd., ${COMPANY_INFO.address}`
  )}`;

  if (status === 'loading') {
    return (
      <div className="flex h-[300px] sm:h-[380px] lg:h-[430px] w-full flex-col items-center justify-center gap-3 overflow-hidden bg-[#F2F7F4] px-6 text-center">
        <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-white text-[#057A55] shadow-xs">
          <Loader2 className="h-5 w-5 animate-spin" aria-hidden="true" />
        </span>
        <p className="font-display text-sm font-bold text-[#0E1714]">
          Locating Green IT Solutions Kathmandu Headquarters...
        </p>
        <p className="text-xs text-[#5E7068]">{COMPANY_INFO.address}</p>
      </div>
    );
  }

  if (status === 'error' || !location) {
    return (
      <div className="flex h-[300px] sm:h-[380px] lg:h-[430px] w-full flex-col items-center justify-center gap-4 overflow-hidden bg-[#F2F7F4] px-6 text-center">
        <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#E6F4EE] text-[#057A55]">
          <MapPin className="h-6 w-6" aria-hidden="true" />
        </span>
        <div className="max-w-md space-y-1.5">
          <p className="font-display text-base font-bold text-[#0E1714]">
            {COMPANY_INFO.name}
          </p>
          <p className="text-sm text-[#4A5B54]">{COMPANY_INFO.address}</p>
          <p className="text-xs text-[#5E7068]">{COMPANY_INFO.officeHours}</p>
        </div>
        <a
          href={fallbackMapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-[42px] items-center gap-2 rounded-lg bg-[#057A55] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#046C4E]"
        >
          <Navigation className="h-4 w-4" aria-hidden="true" />
          Open Directions in Google Maps
          <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
        </a>
      </div>
    );
  }

  return (
    <div className="relative h-[300px] sm:h-[380px] lg:h-[430px] w-full overflow-hidden">
      <GoogleMap
        mapId="DEMO_MAP_ID"
        defaultCenter={{ lat: location.lat, lng: location.lng }}
        defaultZoom={16}
        gestureHandling="cooperative"
        streetViewControl={false}
        mapTypeControl={false}
        fullscreenControl={true}
        internalUsageAttributionIds={['gmp_mcp_codeassist_v1_aistudio']}
        className="h-full w-full"
      >
        <AdvancedMarker
          ref={markerRef}
          position={{ lat: location.lat, lng: location.lng }}
          title={COMPANY_INFO.name}
          onClick={() => setInfoOpen((prev) => !prev)}
        >
          <Pin
            background="#057A55"
            borderColor="#046C4E"
            glyphColor="#FFFFFF"
            scale={1.15}
          />
        </AdvancedMarker>

        {infoOpen && marker && (
          <InfoWindow
            anchor={marker}
            maxWidth={290}
            onCloseClick={() => setInfoOpen(false)}
          >
            <div className="space-y-2 p-1 text-[#0E1714]">
              <div className="flex items-start gap-2">
                <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#E6F4EE] text-[#057A55]">
                  <Building2 className="h-4 w-4" aria-hidden="true" />
                </span>
                <div>
                  <p className="font-display text-sm font-bold leading-snug text-[#0E1714]">
                    {COMPANY_INFO.name}
                  </p>
                  <p className="text-[11px] font-medium text-[#057A55]">
                    Kathmandu Headquarters &amp; QRT Hub
                  </p>
                </div>
              </div>
              <p className="text-xs leading-relaxed text-[#4A5B54]">
                {COMPANY_INFO.address}
                <span className="block text-[11px] text-[#5E7068]">
                  {COMPANY_INFO.poBox} · {COMPANY_INFO.phones[0]}
                </span>
              </p>
              <a
                href={location.googleMapsURI}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded pt-0.5 text-xs font-semibold text-[#057A55] hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-[#057A55]/40"
              >
                <Navigation className="h-3.5 w-3.5" aria-hidden="true" />
                Get Directions in Google Maps
                <ExternalLink className="h-3 w-3" aria-hidden="true" />
              </a>
            </div>
          </InfoWindow>
        )}
      </GoogleMap>
    </div>
  );
}

export function GreenItOfficeMap() {
  const apiKey = import.meta.env.VITE_GOOGLE_MAPS_API_KEY as string | undefined;
  const directionsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    `Green IT Solutions Pvt. Ltd., ${COMPANY_INFO.address}`
  )}`;

  return (
    <section
      aria-labelledby="office-map-heading"
      className="mt-10 sm:mt-14 overflow-hidden rounded-2xl border border-[#DCE5E0] bg-white shadow-[0_18px_42px_-28px_rgba(14,23,20,0.22)]"
    >
      {/* Top Location Header Bar */}
      <div className="flex flex-col gap-4 border-b border-[#E2E8E5] bg-[#F8FAF9] px-4 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-7 sm:py-5">
        <div className="flex items-start gap-3.5">
          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#E6F4EE] text-[#057A55]">
            <MapPin className="h-5 w-5" aria-hidden="true" />
          </span>
          <div>
            <p className="text-xs font-semibold text-[#057A55]">
              Interactive Location Map · Kathmandu Valley
            </p>
            <h2
              id="office-map-heading"
              className="mt-0.5 font-display text-xl font-bold text-[#0E1714]"
            >
              Visit {COMPANY_INFO.name}
            </h2>
            <p className="mt-0.5 text-sm text-[#4A5B54]">
              {COMPANY_INFO.address} ({COMPANY_INFO.poBox})
            </p>
          </div>
        </div>

        <a
          href={directionsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-[42px] w-full sm:w-auto items-center justify-center gap-2 self-start rounded-lg border border-[#057A55] bg-white px-4 py-2 text-xs font-semibold text-[#057A55] transition-colors hover:bg-[#057A55] hover:text-white whitespace-nowrap shrink-0 sm:self-center"
        >
          <Navigation className="h-3.5 w-3.5" aria-hidden="true" />
          Open in Google Maps
          <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
        </a>
      </div>

      {/* Interactive Google Map Canvas */}
      {apiKey ? (
        <APIProvider apiKey={apiKey} language="en" region="NP">
          <KathmanduOfficeMapCanvas />
        </APIProvider>
      ) : (
        <div className="flex h-[300px] sm:h-[380px] lg:h-[430px] w-full flex-col items-center justify-center gap-3 overflow-hidden bg-[#F2F7F4] px-6 text-center">
          <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#E6F4EE] text-[#057A55]">
            <MapPin className="h-6 w-6" aria-hidden="true" />
          </span>
          <p className="font-display text-base font-bold text-[#0E1714]">
            {COMPANY_INFO.address}
          </p>
          <a
            href={directionsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#057A55] hover:underline"
          >
            View on Google Maps
            <ExternalLink className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      )}

      {/* Compact Visitor & Dispatch Details Footer */}
      <div className="grid gap-3.5 sm:gap-4 border-t border-[#E2E8E5] bg-white px-4 py-4 text-xs text-[#4A5B54] sm:grid-cols-3 sm:px-7">
        <div className="flex items-center gap-2.5">
          <Clock className="h-4 w-4 shrink-0 text-[#057A55]" aria-hidden="true" />
          <span>
            <strong className="font-semibold text-[#0E1714]">Office Hours:</strong> Sun – Fri, 9:30 AM – 5:30 PM NPT
          </span>
        </div>
        <div className="flex items-center gap-2.5">
          <Phone className="h-4 w-4 shrink-0 text-[#057A55]" aria-hidden="true" />
          <span>
            <strong className="font-semibold text-[#0E1714]">Desk:</strong>{' '}
            <span className="font-mono tabular-nums">{COMPANY_INFO.phones[0]}</span>
          </span>
        </div>
        <div className="flex items-center gap-2.5">
          <ShieldAlert className="h-4 w-4 shrink-0 text-[#057A55]" aria-hidden="true" />
          <span>
            <strong className="font-semibold text-[#0E1714]">24/7 QRT Hub:</strong>{' '}
            <span className="font-mono tabular-nums text-[#057A55] font-semibold">
              {COMPANY_INFO.qrtMobile}
            </span>
          </span>
        </div>
      </div>
    </section>
  );
}
