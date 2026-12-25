import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Download, Loader2, Lock } from 'lucide-react';
import { WorkspaceLayout } from './components/WorkspaceLayout';
import {
  InvitationCanvas,
  THEME_OPTIONS,
  type InvitationContent,
} from './components/InvitationCanvas';
import type {
  HostContext,
  HostTier,
  InvitationLayoutMode,
  PaperSize,
  ThemeId,
  ToastNotice,
} from './types/print';
import {
  DEFAULT_HOST_CONTEXT,
  EXPORT_FALLBACK_TIMEOUT_MS,
  PAPER_CONFIGS,
  createExportRequestId,
  exportSvgStream,
  formatBytes,
  hasReceivedHostInit,
  isStandaloneWindow,
  subscribeExportComplete,
  subscribeHostInit,
} from './utils/printBridge';
import { buildStorageKey, usePersistedFormState } from './utils/formStorage';

interface InvitationFormState extends InvitationContent, Record<string, unknown> {
  paperSize: PaperSize;
  layoutMode: InvitationLayoutMode;
  showCropMarks: boolean;
  themeId: ThemeId;
}

interface HolidayPreset {
  id: string;
  label: string;
  content: InvitationContent;
}

const TOOL_SLUG = 'christmas-invitation-maker';
const FORM_STORAGE_KEY = buildStorageKey(TOOL_SLUG, 1);
const SHEET_PAGE_COUNT = 1;

const HOLIDAY_PRESETS: HolidayPreset[] = [
  {
    id: 'festive-feast',
    label: 'Festive Feast',
    content: {
      introLine: "We're excited to host a",
      titleLine1: 'FESTIVE',
      titleLine2: 'FEAST',
      dateLine: 'on December 19th',
      timeLine: "at seven o'clock",
      venueLine: 'at our home',
      hostName: 'Yara & Kieran',
      addressLine1: '5512 Calloway Street',
      addressLine2: 'Greensboro, North Carolina',
      rsvpPrompt: 'Let us know if you can make it!',
      phone: '987.654.3210',
      email: 'kieran@gmail.com',
    },
  },
  {
    id: 'christmas-eve',
    label: 'Christmas Eve',
    content: {
      introLine: 'Join us for a cozy',
      titleLine1: 'CHRISTMAS',
      titleLine2: 'EVE PARTY',
      dateLine: 'on December 24th',
      timeLine: 'at six-thirty',
      venueLine: 'at our home',
      hostName: 'The Miller Family',
      addressLine1: '418 Cedar Ridge Lane',
      addressLine2: 'Burlington, Vermont',
      rsvpPrompt: 'Kindly RSVP by December 18th',
      phone: '802.555.0194',
      email: 'claire@millerhome.com',
    },
  },
  {
    id: 'cookie-swap',
    label: 'Cookie Swap',
    content: {
      introLine: "You're invited to a",
      titleLine1: 'HOLIDAY',
      titleLine2: 'COOKIE SWAP',
      dateLine: 'on December 14th',
      timeLine: "at two o'clock",
      venueLine: 'at Maple Cottage',
      hostName: 'Hannah & Leo',
      addressLine1: '204 Birchwood Drive',
      addressLine2: 'Madison, Wisconsin',
      rsvpPrompt: 'Bring two dozen homemade treats!',
      phone: '608.555.0147',
      email: 'hannah.bakes@email.com',
    },
  },
];

const DEFAULT_FORM_STATE: InvitationFormState = {
  ...HOLIDAY_PRESETS[0].content,
  paperSize: 'letter',
  layoutMode: 'full-page',
  showCropMarks: true,
  themeId: 'ink-saver',
};

const FIELD_LIMITS = {
  introLine: 48,
  titleLine1: 22,
  titleLine2: 22,
  dateLine: 38,
  timeLine: 38,
  venueLine: 38,
  hostName: 45,
  addressLine1: 50,
  addressLine2: 50,
  rsvpPrompt: 55,
  phone: 32,
  email: 48,
} as const;

const VALID_THEME_IDS = new Set<ThemeId>(THEME_OPTIONS.map((option) => option.id));

function sanitizeText(raw: unknown, fallback: string, maxLen: number): string {
  return typeof raw === 'string' ? raw.slice(0, maxLen) : fallback;
}

function sanitizeFormState(
  raw: Record<string, unknown>,
  defaults: InvitationFormState
): InvitationFormState {
  const paperSize: PaperSize =
    raw.paperSize === 'letter' || raw.paperSize === 'a4'
      ? raw.paperSize
      : defaults.paperSize;
  const layoutMode: InvitationLayoutMode =
    raw.layoutMode === 'full-page' || raw.layoutMode === 'two-up-5x7'
      ? raw.layoutMode
      : defaults.layoutMode;
  const showCropMarks =
    typeof raw.showCropMarks === 'boolean'
      ? raw.showCropMarks
      : defaults.showCropMarks;
  const themeId: ThemeId =
    typeof raw.themeId === 'string' && VALID_THEME_IDS.has(raw.themeId as ThemeId)
      ? (raw.themeId as ThemeId)
      : defaults.themeId;

  return {
    introLine: sanitizeText(raw.introLine, defaults.introLine, FIELD_LIMITS.introLine),
    titleLine1: sanitizeText(raw.titleLine1, defaults.titleLine1, FIELD_LIMITS.titleLine1),
    titleLine2: sanitizeText(raw.titleLine2, defaults.titleLine2, FIELD_LIMITS.titleLine2),
    dateLine: sanitizeText(raw.dateLine, defaults.dateLine, FIELD_LIMITS.dateLine),
    timeLine: sanitizeText(raw.timeLine, defaults.timeLine, FIELD_LIMITS.timeLine),
    venueLine: sanitizeText(raw.venueLine, defaults.venueLine, FIELD_LIMITS.venueLine),
    hostName: sanitizeText(raw.hostName, defaults.hostName, FIELD_LIMITS.hostName),
    addressLine1: sanitizeText(
      raw.addressLine1,
      defaults.addressLine1,
      FIELD_LIMITS.addressLine1
    ),
    addressLine2: sanitizeText(
      raw.addressLine2,
      defaults.addressLine2,
      FIELD_LIMITS.addressLine2
    ),
    rsvpPrompt: sanitizeText(raw.rsvpPrompt, defaults.rsvpPrompt, FIELD_LIMITS.rsvpPrompt),
    phone: sanitizeText(raw.phone, defaults.phone, FIELD_LIMITS.phone),
    email: sanitizeText(raw.email, defaults.email, FIELD_LIMITS.email),
    paperSize,
    layoutMode,
    showCropMarks,
    themeId,
  };
}

function toSafeFilename(titleLine1: string, titleLine2: string): string {
  const combined = `${titleLine1} ${titleLine2}`.trim();
  const slug = combined
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 48);
  return `${slug || TOOL_SLUG}.pdf`;
}

const INPUT_CLASS =
  'w-full min-h-[40px] px-3 py-2 text-base lg:text-sm text-slate-900 bg-slate-50/70 border border-slate-300 rounded-xl placeholder:text-slate-400 hover:border-slate-400 focus:bg-white focus:border-slate-900 focus:ring-2 focus:ring-slate-900/10 focus:outline-none transition-colors';

export default function App() {
  const [formState, setFormState] = usePersistedFormState(
    FORM_STORAGE_KEY,
    DEFAULT_FORM_STATE,
    sanitizeFormState
  );
  const {
    introLine,
    titleLine1,
    titleLine2,
    dateLine,
    timeLine,
    venueLine,
    hostName,
    addressLine1,
    addressLine2,
    rsvpPrompt,
    phone,
    email,
    paperSize,
    layoutMode,
    showCropMarks,
    themeId,
  } = formState;
  const pageCount = SHEET_PAGE_COUNT;

  const updateFormField = useCallback(
    <K extends keyof InvitationFormState>(field: K, value: InvitationFormState[K]) => {
      setFormState((prev) =>
        prev[field] === value ? prev : { ...prev, [field]: value }
      );
    },
    [setFormState]
  );

  const [hostContext, setHostContext] = useState<HostContext>(DEFAULT_HOST_CONTEXT);
  const showDevTierToggle = useMemo(
    () => import.meta.env.DEV && isStandaloneWindow(),
    []
  );
  const [devTierOverride, setDevTierOverride] = useState<HostTier | null>(null);
  const [toast, setToast] = useState<ToastNotice | null>(null);
  const [isExporting, setIsExporting] = useState(false);

  const svgRefs = useRef<(SVGSVGElement | null)[]>([]);
  const toastTimerRef = useRef<number | null>(null);
  const isExportingRef = useRef(false);
  const activeExportRef = useRef<{
    requestId: string;
    filename: string;
    pageCount: number;
    paperLabel: string;
  } | null>(null);
  const exportTimerRef = useRef<number | null>(null);
  const exportRafRef = useRef<number | null>(null);
  const afterPrintCleanupRef = useRef<(() => void) | null>(null);

  const clearExportPending = useCallback(() => {
    if (exportTimerRef.current !== null) {
      window.clearTimeout(exportTimerRef.current);
      exportTimerRef.current = null;
    }
    if (exportRafRef.current !== null) {
      window.cancelAnimationFrame(exportRafRef.current);
      exportRafRef.current = null;
    }
    if (afterPrintCleanupRef.current) {
      afterPrintCleanupRef.current();
      afterPrintCleanupRef.current = null;
    }
  }, []);

  useEffect(() => {
    return subscribeHostInit((incoming) => {
      setHostContext(incoming);
    });
  }, []);

  useEffect(() => {
    svgRefs.current.length = pageCount;
  }, [pageCount]);

  useEffect(() => {
    return () => {
      clearExportPending();
      if (toastTimerRef.current !== null) {
        window.clearTimeout(toastTimerRef.current);
      }
    };
  }, [clearExportPending]);

  const showToast = useCallback((notice: Omit<ToastNotice, 'id'>) => {
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
    }
    setToast({ id: Date.now(), ...notice });
    toastTimerRef.current = window.setTimeout(() => {
      setToast(null);
      toastTimerRef.current = null;
    }, 5500);
  }, []);

  const dismissToast = useCallback(() => {
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
      toastTimerRef.current = null;
    }
    setToast(null);
  }, []);

  const finishExport = useCallback(
    (notice?: Omit<ToastNotice, 'id'>) => {
      clearExportPending();
      activeExportRef.current = null;
      isExportingRef.current = false;
      setIsExporting(false);
      if (notice) {
        showToast(notice);
      }
    },
    [clearExportPending, showToast]
  );

  useEffect(() => {
    return subscribeExportComplete((event) => {
      if (!isExportingRef.current) {
        return;
      }
      const active = activeExportRef.current;
      if (event.requestId && active?.requestId && event.requestId !== active.requestId) {
        return;
      }

      if (event.status === 'error') {
        finishExport({
          tone: 'error',
          title: 'PDF export failed',
          detail:
            event.message ?? 'Unable to generate your vector PDF. Please try again.',
        });
        return;
      }

      if (event.status === 'cancelled') {
        finishExport(
          event.message
            ? {
                tone: 'info',
                title: 'Export cancelled',
                detail: event.message,
              }
            : undefined
        );
        return;
      }

      const pageWord = active?.pageCount === 1 ? 'page' : 'pages';
      finishExport({
        tone: 'success',
        title: 'Vector PDF downloaded',
        detail:
          event.message ??
          (active
            ? `${active.filename} · ${active.pageCount} ${pageWord} · ${active.paperLabel}`
            : 'Your vector PDF is ready.'),
      });
    });
  }, [finishExport]);

  const handleRegisterSvg = useCallback((pageIndex: number, el: SVGSVGElement | null) => {
    svgRefs.current[pageIndex] = el;
  }, []);

  const handleApplyPreset = useCallback(
    (preset: HolidayPreset) => {
      setFormState((prev) => ({
        ...prev,
        ...preset.content,
      }));
      showToast({
        tone: 'info',
        title: `Loaded "${preset.label}" preset`,
        detail: 'Updated event, host, and RSVP copy while keeping your layout and theme.',
      });
    },
    [setFormState, showToast]
  );

  const handleReset = useCallback(() => {
    setFormState(DEFAULT_FORM_STATE);
    showToast({
      tone: 'info',
      title: 'Workspace reset',
      detail: 'Restored default Festive Feast copy, US Letter full-page layout, and Ink Saver theme.',
    });
  }, [setFormState, showToast]);

  const paper = PAPER_CONFIGS[paperSize];
  const activeTheme =
    THEME_OPTIONS.find((option) => option.id === themeId) ?? THEME_OPTIONS[0];
  const effectiveTier: HostTier =
    showDevTierToggle && devTierOverride !== null ? devTierOverride : hostContext.tier;
  const showProLock = activeTheme.isPro && effectiveTier === 'free';

  const activePresetId = useMemo(() => {
    const match = HOLIDAY_PRESETS.find(
      (preset) =>
        preset.content.titleLine1 === titleLine1 &&
        preset.content.titleLine2 === titleLine2 &&
        preset.content.hostName === hostName
    );
    return match?.id ?? null;
  }, [titleLine1, titleLine2, hostName]);

  const invitationContent: InvitationContent = useMemo(
    () => ({
      introLine,
      titleLine1,
      titleLine2,
      dateLine,
      timeLine,
      venueLine,
      hostName,
      addressLine1,
      addressLine2,
      rsvpPrompt,
      phone,
      email,
    }),
    [
      introLine,
      titleLine1,
      titleLine2,
      dateLine,
      timeLine,
      venueLine,
      hostName,
      addressLine1,
      addressLine2,
      rsvpPrompt,
      phone,
      email,
    ]
  );

  const handleExport = () => {
    if (isExportingRef.current) {
      return;
    }

    const requestId = createExportRequestId();
    const filename = toSafeFilename(titleLine1, titleLine2);
    const activePaper = paper;
    const isProTheme = activeTheme.isPro;

    isExportingRef.current = true;
    setIsExporting(true);
    activeExportRef.current = {
      requestId,
      filename,
      pageCount,
      paperLabel: activePaper.shortLabel,
    };

    exportRafRef.current = window.requestAnimationFrame(() => {
      exportRafRef.current = window.requestAnimationFrame(() => {
        exportRafRef.current = null;
        if (!isExportingRef.current || activeExportRef.current?.requestId !== requestId) {
          return;
        }

        let result;
        try {
          const activeRefs = svgRefs.current.slice(0, pageCount);
          result = exportSvgStream(activeRefs, {
            pageSize: activePaper.id,
            widthPt: activePaper.widthPt,
            heightPt: activePaper.heightPt,
            filename,
            isProTheme,
            requestId,
          });
        } catch {
          finishExport({
            tone: 'error',
            title: 'PDF export failed',
            detail: 'Unable to serialize vector sheets for export. Please try again.',
          });
          return;
        }

        if (!isExportingRef.current || activeExportRef.current?.requestId !== requestId) {
          return;
        }

        if (result.pageCount === 0) {
          finishExport({
            tone: 'error',
            title: 'No printable vector sheets found',
            detail: 'Unable to serialize SVG stream from the preview stage.',
          });
          return;
        }

        const sizeLabel = formatBytes(result.totalBytes);
        const proFlag = isProTheme ? 'Pro theme' : 'Free theme';
        const pageWord = result.pageCount === 1 ? 'page' : 'pages';

        const shouldUseDevPdfDownload =
          import.meta.env.DEV &&
          (result.mode === 'standalone' ||
            (result.mode === 'iframe' && !hasReceivedHostInit()));

        if (import.meta.env.DEV && shouldUseDevPdfDownload) {
          void (async () => {
            try {
              const { exportDevVectorPdf } = await import('./utils/devPdfExport');
              const pdfResult = await exportDevVectorPdf(result.payload);
              if (!isExportingRef.current || activeExportRef.current?.requestId !== requestId) {
                return;
              }
              finishExport({
                tone: 'success',
                title: 'Vector PDF downloaded',
                detail: `${pdfResult.filename} · ${pdfResult.pageCount} ${pageWord} · ${activePaper.shortLabel} · ${formatBytes(pdfResult.pdfBytes)}`,
              });
            } catch {
              if (!isExportingRef.current || activeExportRef.current?.requestId !== requestId) {
                return;
              }
              finishExport({
                tone: 'error',
                title: 'PDF export failed',
                detail: 'Unable to compile your vector PDF in dev mode. Please try again.',
              });
            }
          })();
          return;
        }

        if (result.mode === 'standalone') {
          const completeStandalone = () => {
            finishExport({
              tone: 'success',
              title: 'Vector SVG stream generated',
              detail: `${result.pageCount} ${pageWord} · ${activePaper.shortLabel} · ${proFlag} · ${sizeLabel}`,
            });
          };

          const handleAfterPrint = () => {
            completeStandalone();
          };
          window.addEventListener('afterprint', handleAfterPrint, { once: true });
          afterPrintCleanupRef.current = () => {
            window.removeEventListener('afterprint', handleAfterPrint);
          };

          if (typeof window.print === 'function') {
            window.print();
          }

          exportTimerRef.current = window.setTimeout(() => {
            completeStandalone();
          }, 500);
          return;
        }

        const bridgeTitle =
          result.mode === 'iframe'
            ? 'Sent to PrintReady host'
            : result.mode === 'android'
              ? 'Sent to Android print bridge'
              : 'Sent to iOS print bridge';

        exportTimerRef.current = window.setTimeout(() => {
          finishExport({
            tone: 'info',
            title: bridgeTitle,
            detail: `${result.pageCount} ${pageWord} · ${activePaper.shortLabel} · ${sizeLabel}`,
          });
        }, EXPORT_FALLBACK_TIMEOUT_MS);
      });
    });
  };

  const headerActions = (
    <>
      <span className="text-xs font-medium text-slate-500 sm:hidden">Paper Size</span>

      <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
        {showDevTierToggle ? (
          <div
            role="group"
            aria-label="Simulate host tier"
            className="inline-flex items-center gap-0.5 p-1 bg-slate-200/70 sm:bg-slate-100 border border-slate-200/90 sm:border-slate-200/80 rounded-xl shrink-0"
          >
            {(['free', 'pro'] as const).map((tierValue) => {
              const active = effectiveTier === tierValue;
              return (
                <button
                  key={tierValue}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setDevTierOverride(tierValue)}
                  className={`min-h-[28px] sm:min-h-[30px] px-2.5 py-1 rounded-lg text-xs font-medium capitalize transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-slate-900 ${
                    active
                      ? 'bg-white text-slate-900 shadow-[0_1px_2px_rgba(15,23,42,0.08)]'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {tierValue}
                </button>
              );
            })}
          </div>
        ) : null}

        <div
          role="group"
          aria-label="Paper size"
          className="inline-flex items-center gap-0.5 p-1 bg-slate-200/70 sm:bg-slate-100 border border-slate-200/90 sm:border-slate-200/80 rounded-xl shrink-0"
        >
          {(['letter', 'a4'] as PaperSize[]).map((sizeKey) => {
            const cfg = PAPER_CONFIGS[sizeKey];
            const isSelected = paperSize === sizeKey;
            return (
              <button
                key={sizeKey}
                type="button"
                aria-pressed={isSelected}
                onClick={() => updateFormField('paperSize', sizeKey)}
                className={`min-h-[28px] sm:min-h-[30px] px-2.5 sm:px-3 py-1 rounded-lg text-xs font-medium whitespace-nowrap transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-slate-900 ${
                  isSelected
                    ? 'bg-white text-slate-900 shadow-[0_1px_2px_rgba(15,23,42,0.08)]'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {cfg.shortLabel}
              </button>
            );
          })}
        </div>
      </div>
    </>
  );

  const primaryAction = (
    <button
      type="button"
      onClick={handleExport}
      disabled={isExporting}
      aria-busy={isExporting}
      className="w-full lg:w-auto lg:min-w-[204px] min-h-[42px] lg:min-h-[40px] px-4 py-2 rounded-xl bg-slate-900 text-white text-sm font-semibold hover:bg-slate-800 active:bg-slate-950 disabled:bg-slate-900/75 disabled:text-white/90 disabled:hover:bg-slate-900/75 disabled:cursor-not-allowed shadow-xs transition-colors inline-flex items-center justify-center gap-2 whitespace-nowrap touch-manipulation cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-900"
    >
      {isExporting ? (
        <Loader2 className="w-4 h-4 text-slate-200 shrink-0 animate-spin" aria-hidden="true" />
      ) : showProLock ? (
        <Lock className="w-4 h-4 text-slate-300 shrink-0" aria-hidden="true" />
      ) : (
        <Download className="w-4 h-4 text-slate-200 shrink-0" aria-hidden="true" />
      )}
      <span className="truncate">
        {isExporting ? 'Generating PDF...' : 'Download Vector PDF'}
      </span>
    </button>
  );

  const controls = (
    <>
      {/* 1. Invitation Details */}
      <section aria-labelledby="section-event" className="space-y-3.5">
        <div className="flex items-center justify-between gap-2">
          <h2 id="section-event" className="text-xs font-semibold text-slate-900">
            1. Invitation Details
          </h2>
          <button
            type="button"
            onClick={handleReset}
            className="text-xs font-medium text-slate-400 hover:text-slate-900 transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-slate-900 rounded px-1 py-0.5"
          >
            Reset
          </button>
        </div>

        {/* Quick Holiday Presets */}
        <div className="space-y-1.5">
          <span className="text-[11px] font-medium text-slate-500 block">
            Quick Occasion Presets
          </span>
          <div
            role="group"
            aria-label="Quick occasion presets"
            className="grid grid-cols-3 gap-1.5"
          >
            {HOLIDAY_PRESETS.map((preset) => {
              const isSelected = activePresetId === preset.id;
              return (
                <button
                  key={preset.id}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => handleApplyPreset(preset)}
                  className={`min-h-[34px] px-2 py-1.5 rounded-lg border text-xs font-medium whitespace-nowrap truncate transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-slate-900 ${
                    isSelected
                      ? 'border-slate-900 bg-slate-900 text-white'
                      : 'border-slate-200 bg-slate-50/70 text-slate-700 hover:border-slate-300 hover:bg-slate-100/80'
                  }`}
                >
                  {preset.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="space-y-1.5">
          <div className="flex items-center justify-between gap-2">
            <label htmlFor="intro-line" className="text-xs font-medium text-slate-700">
              Opening Line
            </label>
            <span className="text-[11px] text-slate-400 font-mono font-tabular">
              {introLine.length}/{FIELD_LIMITS.introLine}
            </span>
          </div>
          <input
            id="intro-line"
            type="text"
            value={introLine}
            maxLength={FIELD_LIMITS.introLine}
            onChange={(e) => updateFormField('introLine', e.target.value)}
            placeholder="We're excited to host a"
            className={INPUT_CLASS}
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div className="space-y-1.5">
            <div className="flex items-center justify-between gap-2">
              <label htmlFor="title-line-1" className="text-xs font-medium text-slate-700">
                Main Title (Line 1)
              </label>
              <span className="text-[11px] text-slate-400 font-mono font-tabular">
                {titleLine1.length}/{FIELD_LIMITS.titleLine1}
              </span>
            </div>
            <input
              id="title-line-1"
              type="text"
              value={titleLine1}
              maxLength={FIELD_LIMITS.titleLine1}
              onChange={(e) => updateFormField('titleLine1', e.target.value)}
              placeholder="FESTIVE"
              className={INPUT_CLASS}
            />
          </div>

          <div className="space-y-1.5">
            <div className="flex items-center justify-between gap-2">
              <label htmlFor="title-line-2" className="text-xs font-medium text-slate-700">
                Main Title (Line 2)
              </label>
              <span className="text-[11px] text-slate-400 font-mono font-tabular">
                {titleLine2.length}/{FIELD_LIMITS.titleLine2}
              </span>
            </div>
            <input
              id="title-line-2"
              type="text"
              value={titleLine2}
              maxLength={FIELD_LIMITS.titleLine2}
              onChange={(e) => updateFormField('titleLine2', e.target.value)}
              placeholder="FEAST"
              className={INPUT_CLASS}
            />
          </div>
        </div>

        <div className="space-y-1.5">
          <div className="flex items-center justify-between gap-2">
            <label htmlFor="date-line" className="text-xs font-medium text-slate-700">
              Date Line
            </label>
            <span className="text-[11px] text-slate-400 font-mono font-tabular">
              {dateLine.length}/{FIELD_LIMITS.dateLine}
            </span>
          </div>
          <input
            id="date-line"
            type="text"
            value={dateLine}
            maxLength={FIELD_LIMITS.dateLine}
            onChange={(e) => updateFormField('dateLine', e.target.value)}
            placeholder="on December 19th"
            className={INPUT_CLASS}
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div className="space-y-1.5">
            <div className="flex items-center justify-between gap-2">
              <label htmlFor="time-line" className="text-xs font-medium text-slate-700">
                Time Line
              </label>
              <span className="text-[11px] text-slate-400 font-mono font-tabular">
                {timeLine.length}/{FIELD_LIMITS.timeLine}
              </span>
            </div>
            <input
              id="time-line"
              type="text"
              value={timeLine}
              maxLength={FIELD_LIMITS.timeLine}
              onChange={(e) => updateFormField('timeLine', e.target.value)}
              placeholder="at seven o'clock"
              className={INPUT_CLASS}
            />
          </div>

          <div className="space-y-1.5">
            <div className="flex items-center justify-between gap-2">
              <label htmlFor="venue-line" className="text-xs font-medium text-slate-700">
                Venue Line
              </label>
              <span className="text-[11px] text-slate-400 font-mono font-tabular">
                {venueLine.length}/{FIELD_LIMITS.venueLine}
              </span>
            </div>
            <input
              id="venue-line"
              type="text"
              value={venueLine}
              maxLength={FIELD_LIMITS.venueLine}
              onChange={(e) => updateFormField('venueLine', e.target.value)}
              placeholder="at our home"
              className={INPUT_CLASS}
            />
          </div>
        </div>
      </section>

      <div className="border-t border-slate-100" />

      {/* 2. Host & RSVP Info */}
      <section aria-labelledby="section-rsvp" className="space-y-3.5">
        <div className="flex items-center justify-between gap-2">
          <h2 id="section-rsvp" className="text-xs font-semibold text-slate-900">
            2. Host &amp; RSVP Info
          </h2>
          <span className="text-[11px] text-slate-500 whitespace-nowrap">
            Blank lines hide
          </span>
        </div>

        <div className="space-y-1.5">
          <div className="flex items-center justify-between gap-2">
            <label htmlFor="host-name" className="text-xs font-medium text-slate-700">
              Host Name(s)
            </label>
            <span className="text-[11px] text-slate-400 font-mono font-tabular">
              {hostName.length}/{FIELD_LIMITS.hostName}
            </span>
          </div>
          <input
            id="host-name"
            type="text"
            value={hostName}
            maxLength={FIELD_LIMITS.hostName}
            onChange={(e) => updateFormField('hostName', e.target.value)}
            placeholder="Yara & Kieran"
            className={INPUT_CLASS}
          />
        </div>

        <div className="space-y-1.5">
          <div className="flex items-center justify-between gap-2">
            <label htmlFor="address-line-1" className="text-xs font-medium text-slate-700">
              Street Address
            </label>
            <span className="text-[11px] text-slate-400 font-mono font-tabular">
              {addressLine1.length}/{FIELD_LIMITS.addressLine1}
            </span>
          </div>
          <input
            id="address-line-1"
            type="text"
            value={addressLine1}
            maxLength={FIELD_LIMITS.addressLine1}
            onChange={(e) => updateFormField('addressLine1', e.target.value)}
            placeholder="5512 Calloway Street"
            className={INPUT_CLASS}
          />
        </div>

        <div className="space-y-1.5">
          <div className="flex items-center justify-between gap-2">
            <label htmlFor="address-line-2" className="text-xs font-medium text-slate-700">
              City &amp; State
            </label>
            <span className="text-[11px] text-slate-400 font-mono font-tabular">
              {addressLine2.length}/{FIELD_LIMITS.addressLine2}
            </span>
          </div>
          <input
            id="address-line-2"
            type="text"
            value={addressLine2}
            maxLength={FIELD_LIMITS.addressLine2}
            onChange={(e) => updateFormField('addressLine2', e.target.value)}
            placeholder="Greensboro, North Carolina"
            className={INPUT_CLASS}
          />
        </div>

        <div className="space-y-1.5">
          <div className="flex items-center justify-between gap-2">
            <label htmlFor="rsvp-prompt" className="text-xs font-medium text-slate-700">
              RSVP Message
            </label>
            <span className="text-[11px] text-slate-400 font-mono font-tabular">
              {rsvpPrompt.length}/{FIELD_LIMITS.rsvpPrompt}
            </span>
          </div>
          <input
            id="rsvp-prompt"
            type="text"
            value={rsvpPrompt}
            maxLength={FIELD_LIMITS.rsvpPrompt}
            onChange={(e) => updateFormField('rsvpPrompt', e.target.value)}
            placeholder="Let us know if you can make it!"
            className={INPUT_CLASS}
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div className="space-y-1.5">
            <div className="flex items-center justify-between gap-2">
              <label htmlFor="rsvp-phone" className="text-xs font-medium text-slate-700">
                Phone
              </label>
              <span className="text-[11px] text-slate-400 font-mono font-tabular">
                {phone.length}/{FIELD_LIMITS.phone}
              </span>
            </div>
            <input
              id="rsvp-phone"
              type="text"
              value={phone}
              maxLength={FIELD_LIMITS.phone}
              onChange={(e) => updateFormField('phone', e.target.value)}
              placeholder="987.654.3210"
              className={INPUT_CLASS}
            />
          </div>

          <div className="space-y-1.5">
            <div className="flex items-center justify-between gap-2">
              <label htmlFor="rsvp-email" className="text-xs font-medium text-slate-700">
                Email
              </label>
              <span className="text-[11px] text-slate-400 font-mono font-tabular">
                {email.length}/{FIELD_LIMITS.email}
              </span>
            </div>
            <input
              id="rsvp-email"
              type="text"
              value={email}
              maxLength={FIELD_LIMITS.email}
              onChange={(e) => updateFormField('email', e.target.value)}
              placeholder="kieran@gmail.com"
              className={INPUT_CLASS}
            />
          </div>
        </div>
      </section>

      <div className="border-t border-slate-100" />

      {/* 3. Card Layout */}
      <section aria-labelledby="section-layout" className="space-y-3">
        <div className="flex items-center justify-between gap-2">
          <h2 id="section-layout" className="text-xs font-semibold text-slate-900">
            3. Card Layout
          </h2>
          <span className="text-[11px] text-slate-500 font-tabular whitespace-nowrap">
            {layoutMode === 'two-up-5x7' ? '2 × (5 × 7 in)' : '1-Up Full Sheet'}
          </span>
        </div>

        <div
          role="group"
          aria-label="Invitation layout format"
          className="grid grid-cols-2 gap-1 p-1 bg-slate-100 border border-slate-200/80 rounded-xl"
        >
          {(
            [
              { id: 'full-page', label: 'Full Page (1-Up)' },
              { id: 'two-up-5x7', label: '2-Up (5×7 in)' },
            ] as const
          ).map((option) => {
            const isSelected = layoutMode === option.id;
            return (
              <button
                key={option.id}
                type="button"
                aria-pressed={isSelected}
                onClick={() => updateFormField('layoutMode', option.id)}
                className={`min-h-[34px] px-2.5 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-slate-900 ${
                  isSelected
                    ? 'bg-white text-slate-900 shadow-[0_1px_2px_rgba(15,23,42,0.08)]'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {option.label}
              </button>
            );
          })}
        </div>

        {layoutMode === 'two-up-5x7' ? (
          <label className="flex items-start gap-2.5 p-2.5 rounded-xl bg-slate-50/80 border border-slate-200/80 cursor-pointer select-none">
            <input
              type="checkbox"
              checked={showCropMarks}
              onChange={(e) => updateFormField('showCropMarks', e.target.checked)}
              className="mt-0.5 h-4 w-4 rounded border-slate-300 text-slate-900 accent-slate-900 cursor-pointer"
            />
            <span className="text-xs text-slate-700 leading-snug">
              <span className="font-medium text-slate-900 block">
                Show trim &amp; crop marks
              </span>
              <span className="text-[11px] text-slate-500">
                Adds subtle cut guides for two true 5×7 in cards (fits A7 envelopes).
              </span>
            </span>
          </label>
        ) : null}
      </section>

      <div className="border-t border-slate-100" />

      {/* 4. Print Themes */}
      <section aria-labelledby="section-theme" className="space-y-3">
        <div className="flex items-center justify-between gap-2">
          <h2 id="section-theme" className="text-xs font-semibold text-slate-900">
            4. Print Themes
          </h2>
          <span className="text-[11px] text-slate-500 whitespace-nowrap">
            Live preview
          </span>
        </div>

        <div role="radiogroup" aria-label="Print theme" className="space-y-2.5">
          {THEME_OPTIONS.map((option) => {
            const isSelected = themeId === option.id;
            return (
              <button
                key={option.id}
                type="button"
                role="radio"
                aria-checked={isSelected}
                onClick={() => updateFormField('themeId', option.id)}
                className={`w-full p-3 rounded-xl border-2 text-left transition-colors flex items-center gap-3 cursor-pointer focus-visible:outline-2 focus-visible:outline-slate-900 ${
                  isSelected
                    ? 'border-slate-900 bg-slate-50/90 shadow-[0_1px_2px_rgba(15,23,42,0.06)]'
                    : 'border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50/50'
                }`}
              >
                <div
                  className="w-10 h-10 rounded-lg border border-slate-200 bg-white flex items-center justify-center shrink-0"
                  aria-hidden="true"
                >
                  <div className="flex items-center gap-1">
                    {option.swatchClasses.map((bgClass, idx) => (
                      <span
                        key={idx}
                        className={`w-2 h-5 rounded-xs border border-slate-900/10 block ${bgClass}`}
                      />
                    ))}
                  </div>
                </div>

                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2 text-xs">
                    <span className="font-semibold text-slate-900 whitespace-nowrap">
                      {option.name}
                    </span>
                    <span aria-hidden="true" className="text-slate-300">
                      ·
                    </span>
                    <span
                      className={`text-[11px] font-medium whitespace-nowrap ${
                        option.isPro ? 'text-slate-700' : 'text-slate-500'
                      }`}
                    >
                      {option.isPro ? 'Pro' : 'Free'}
                    </span>
                  </div>
                  <p className="mt-0.5 text-[11px] text-slate-500 leading-snug">
                    {option.description}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </section>
    </>
  );

  const proNotice = showProLock ? (
    <div className="bg-amber-50/90 border-b border-amber-200/90 px-4 sm:px-6 py-2 flex items-center gap-2 text-xs text-amber-950">
      <Lock className="w-3.5 h-3.5 text-amber-700 shrink-0" aria-hidden="true" />
      <p className="leading-snug min-w-0">
        <span className="font-semibold">Pro Theme</span>
        <span aria-hidden="true" className="mx-1.5 text-amber-400">
          ·
        </span>
        <span>Free to preview, Pro required to download.</span>
      </p>
    </div>
  ) : undefined;

  const printGuide = (
    <section
      aria-labelledby="print-guide-heading"
      className="bg-white border border-slate-200 rounded-2xl p-4 sm:p-5 text-xs text-slate-600"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 pb-3 mb-3 border-b border-slate-100">
        <h2 id="print-guide-heading" className="text-sm font-semibold text-slate-900">
          Print &amp; Paper Guide
        </h2>
        <span className="text-[11px] text-slate-500 font-tabular">
          Recommended · 65–110 lb (176–300 gsm) matte cardstock
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 leading-relaxed">
        <div>
          <strong className="text-slate-900 font-semibold block mb-0.5">
            1. Print at 100% / Actual Size
          </strong>
          Disable &ldquo;Fit to Page&rdquo; in your PDF viewer so 2-Up 5×7 in cards stay exact
          for standard A7 envelopes (5.25 × 7.25 in).
        </div>
        <div>
          <strong className="text-slate-900 font-semibold block mb-0.5">
            2. Crisp Card Trimming
          </strong>
          In 2-Up mode, align a paper trimmer or metal ruler with the outer corner crop marks for
          clean, border-free 5×7 invitations.
        </div>
        <div>
          <strong className="text-slate-900 font-semibold block mb-0.5">
            3. 100% Vector Holiday Art
          </strong>
          Every ribbon curve, pine needle, gingerbread shingle, and serif letter exports as pure
          vector paths for razor-sharp printing at any DPI.
        </div>
      </div>
    </section>
  );

  return (
    <WorkspaceLayout
      toolTitle="Christmas Invitation Maker"
      toolSubtitle="Customize event details, RSVP info, 5×7 card layout & themes"
      paper={paper}
      pageCount={pageCount}
      controls={controls}
      headerActions={headerActions}
      primaryAction={primaryAction}
      proNotice={proNotice}
      printGuide={printGuide}
      toast={toast}
      onDismissToast={dismissToast}
      renderPreview={(sheetWidthClass) => (
        <InvitationCanvas
          content={invitationContent}
          paper={paper}
          layoutMode={layoutMode}
          showCropMarks={showCropMarks}
          themeId={themeId}
          hostTier={effectiveTier}
          sheetWidthClass={sheetWidthClass}
          onRegisterSvg={handleRegisterSvg}
        />
      )}
    />
  );
}
