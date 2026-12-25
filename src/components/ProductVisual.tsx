import React, { useState } from 'react';
import type { ArtworkVariant, MenuItem } from '../data/menuItems';

interface ProductVisualProps {
  item: Pick<
    MenuItem,
    'nameFa' | 'nameEn' | 'image' | 'artworkVariant' | 'subCategoryLabel'
  > & {
    tastingNotes?: string;
  };
  className?: string;
  aspectClass?: string;
  priority?: boolean;
}

type BotanicalVessel =
  | 'espresso_cup'
  | 'cappuccino_cup'
  | 'americano_cup'
  | 'caramel_cup'
  | 'iced_layered_glass'
  | 'iced_clear_glass'
  | 'matcha_bowl'
  | 'tea_cup'
  | 'spiced_mug'
  | 'cheesecake_slice';

interface PlateTheme {
  labelEn: string;
  vessel: BotanicalVessel;
  accentTone: 'pine' | 'teal' | 'oak';
  garnish?: 'foam' | 'caramel' | 'cocoa' | 'matcha' | 'herb' | 'pistachio' | 'berry' | 'lemon' | 'cream';
}

const PLATE_THEMES: Record<ArtworkVariant, PlateTheme> = {
  espresso: {
    labelEn: '9 BAR · SINGLE ORIGIN',
    vessel: 'espresso_cup',
    accentTone: 'oak',
  },
  americano: {
    labelEn: 'PURE LONG EXTRACTION',
    vessel: 'americano_cup',
    accentTone: 'pine',
  },
  cappuccino: {
    labelEn: 'VELVET MICROFOAM',
    vessel: 'cappuccino_cup',
    accentTone: 'oak',
    garnish: 'foam',
  },
  latte: {
    labelEn: 'SILKY ROSETTA POUR',
    vessel: 'cappuccino_cup',
    accentTone: 'pine',
    garnish: 'foam',
  },
  flat_white: {
    labelEn: 'DOUBLE RISTRETTO',
    vessel: 'espresso_cup',
    accentTone: 'pine',
    garnish: 'cream',
  },
  mocha: {
    labelEn: 'DARK CACAO ESPRESSO',
    vessel: 'cappuccino_cup',
    accentTone: 'oak',
    garnish: 'cocoa',
  },
  caramel_macchiato: {
    labelEn: 'GOLDEN CARAMEL DRIZZLE',
    vessel: 'caramel_cup',
    accentTone: 'oak',
    garnish: 'caramel',
  },
  iced_americano: {
    labelEn: 'CHILLED CRYSTAL POUR',
    vessel: 'iced_clear_glass',
    accentTone: 'teal',
  },
  iced_latte: {
    labelEn: 'MARBLED ICED ESPRESSO',
    vessel: 'iced_layered_glass',
    accentTone: 'teal',
    garnish: 'cream',
  },
  iced_mocha: {
    labelEn: 'CHILLED BELGIAN COCOA',
    vessel: 'iced_layered_glass',
    accentTone: 'oak',
    garnish: 'cocoa',
  },
  iced_caramel_latte: {
    labelEn: 'SALTED CARAMEL OVER ICE',
    vessel: 'iced_layered_glass',
    accentTone: 'oak',
    garnish: 'caramel',
  },
  cold_brew: {
    labelEn: '16H SLOW COLD STEEP',
    vessel: 'iced_clear_glass',
    accentTone: 'pine',
  },
  iced_white_mocha: {
    labelEn: 'WHITE VELVET CHILLED',
    vessel: 'iced_layered_glass',
    accentTone: 'teal',
    garnish: 'foam',
  },
  masala_chai: {
    labelEn: 'CARDAMOM & SPICE BREW',
    vessel: 'spiced_mug',
    accentTone: 'oak',
    garnish: 'herb',
  },
  matcha_latte: {
    labelEn: 'CEREMONIAL UJI MATCHA',
    vessel: 'matcha_bowl',
    accentTone: 'pine',
    garnish: 'matcha',
  },
  persian_tea: {
    labelEn: 'WHOLE LEAF INFUSION',
    vessel: 'tea_cup',
    accentTone: 'oak',
    garnish: 'herb',
  },
  herbal_tea: {
    labelEn: 'BOTANICAL HARMONY',
    vessel: 'tea_cup',
    accentTone: 'teal',
    garnish: 'herb',
  },
  hot_chocolate: {
    labelEn: '65% ARTISAN CACAO',
    vessel: 'spiced_mug',
    accentTone: 'oak',
    garnish: 'cocoa',
  },
  classic_cheesecake: {
    labelEn: 'MADAGASCAR VANILLA',
    vessel: 'cheesecake_slice',
    accentTone: 'oak',
    garnish: 'cream',
  },
  ny_cheesecake: {
    labelEn: 'GOLDEN BAKED VELVET',
    vessel: 'cheesecake_slice',
    accentTone: 'oak',
    garnish: 'lemon',
  },
  lotus_cheesecake: {
    labelEn: 'CARAMELIZED BISCOFF',
    vessel: 'cheesecake_slice',
    accentTone: 'oak',
    garnish: 'caramel',
  },
  chocolate_cheesecake: {
    labelEn: 'DARK BELGIAN GANACHE',
    vessel: 'cheesecake_slice',
    accentTone: 'pine',
    garnish: 'cocoa',
  },
  pistachio_cheesecake: {
    labelEn: 'ROASTED PISTACHIO',
    vessel: 'cheesecake_slice',
    accentTone: 'pine',
    garnish: 'pistachio',
  },
  blueberry_cheesecake: {
    labelEn: 'WILD BERRY COMPOTE',
    vessel: 'cheesecake_slice',
    accentTone: 'teal',
    garnish: 'berry',
  },
};

function renderBotanicalIllustration(theme: PlateTheme) {
  const accentColorClass =
    theme.accentTone === 'teal'
      ? 'text-[var(--accent-secondary)]'
      : theme.accentTone === 'pine'
        ? 'text-[var(--accent-active)]'
        : 'text-[var(--accent-warm)]';

  return (
    <svg
      viewBox="0 0 140 120"
      className={`h-24 w-28 ${accentColorClass}`}
      aria-hidden="true"
    >
      {/* Subtle Architectural Arched Window Halo */}
      <path
        d="M36 102 V52 A34 34 0 0 1 104 52 V102"
        fill="currentColor"
        fillOpacity="0.06"
        stroke="currentColor"
        strokeOpacity="0.22"
        strokeWidth="1.1"
      />
      {/* Warm Oak Base Line */}
      <line
        x1="24"
        y1="102"
        x2="116"
        y2="102"
        stroke="var(--accent-warm)"
        strokeOpacity="0.45"
        strokeWidth="1.2"
        strokeLinecap="round"
      />

      {theme.vessel === 'espresso_cup' && (
        <g fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
          <path d="M46 56 H90 L84 85 C83 90, 53 90, 52 85 Z" fill="currentColor" fillOpacity="0.09" />
          <path d="M89 61 C99 61, 99 77, 86 78" />
          <ellipse cx="68" cy="94" rx="28" ry="4" strokeOpacity="0.55" />
          <path d="M62 44 Q59 35 65 28 M73 43 Q77 34 71 27" strokeOpacity="0.5" strokeWidth="1.15" />
        </g>
      )}

      {theme.vessel === 'americano_cup' && (
        <g fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
          <path d="M42 52 H94 L89 88 C88 94, 48 94, 47 88 Z" fill="currentColor" fillOpacity="0.08" />
          <path d="M93 58 C105 58, 105 78, 90 80" />
          <line x1="46" y1="62" x2="90" y2="62" strokeOpacity="0.4" strokeWidth="1" />
          <path d="M61 41 Q58 32 64 25 M73 40 Q76 31 70 24" strokeOpacity="0.48" strokeWidth="1.15" />
        </g>
      )}

      {(theme.vessel === 'cappuccino_cup' || theme.vessel === 'caramel_cup') && (
        <g fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
          <path d="M40 55 H96 C95 79, 84 91, 68 91 C52 91, 41 79, 40 55 Z" fill="currentColor" fillOpacity="0.09" />
          <path d="M95 60 C106 60, 106 77, 92 79" />
          <ellipse cx="68" cy="96" rx="30" ry="4" strokeOpacity="0.55" />
          {theme.garnish === 'caramel' ? (
            <path d="M52 55 Q60 47 68 55 Q76 63 84 55" stroke="var(--accent-warm)" strokeWidth="1.3" />
          ) : (
            <path d="M52 51 Q68 42 84 51" strokeOpacity="0.65" />
          )}
          <path d="M63 39 Q60 30 66 24 M75 38 Q78 29 72 23" strokeOpacity="0.46" strokeWidth="1.1" />
        </g>
      )}

      {theme.vessel === 'spiced_mug' && (
        <g fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
          <rect x="44" y="48" width="46" height="44" rx="7" fill="currentColor" fillOpacity="0.09" />
          <path d="M90 56 C103 56, 103 80, 90 80" />
          <path d="M52 48 Q67 39 82 48" strokeOpacity="0.55" />
          <line x1="76" y1="30" x2="66" y2="54" stroke="var(--accent-warm)" strokeOpacity="0.72" strokeWidth="1.5" />
          <path d="M58 37 Q55 29 61 23" strokeOpacity="0.45" strokeWidth="1.1" />
        </g>
      )}

      {(theme.vessel === 'iced_clear_glass' || theme.vessel === 'iced_layered_glass') && (
        <g fill="none" stroke="currentColor" strokeWidth="1.35" strokeLinecap="round" strokeLinejoin="round">
          <path d="M49 36 L54 94 H86 L91 36 Z" fill="currentColor" fillOpacity="0.08" />
          <line x1="59" y1="42" x2="62" y2="88" strokeOpacity="0.3" strokeWidth="1" />
          <line x1="81" y1="42" x2="78" y2="88" strokeOpacity="0.3" strokeWidth="1" />
          <rect x="57" y="45" width="12" height="12" rx="2" transform="rotate(14 63 51)" strokeOpacity="0.68" />
          <rect x="69" y="57" width="11" height="11" rx="2" transform="rotate(-12 74 62)" strokeOpacity="0.58" />
          {theme.vessel === 'iced_layered_glass' && (
            <path d="M52 68 Q68 62 88 70" stroke="var(--accent-warm)" strokeOpacity="0.75" strokeWidth="1.3" />
          )}
          <line x1="82" y1="22" x2="66" y2="84" strokeOpacity="0.65" strokeWidth="1.25" />
        </g>
      )}

      {theme.vessel === 'matcha_bowl' && (
        <g fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
          <path d="M38 56 H102 C100 82, 86 94, 70 94 C54 94, 40 82, 38 56 Z" fill="currentColor" fillOpacity="0.11" />
          <path d="M54 94 H86" strokeOpacity="0.6" />
          <path d="M50 56 Q70 48 90 56" strokeOpacity="0.65" />
          {/* Botanical Leaf Accent */}
          <path d="M70 45 C70 34, 80 28, 86 30 C84 38, 78 44, 70 45 Z" fill="currentColor" fillOpacity="0.2" />
        </g>
      )}

      {theme.vessel === 'tea_cup' && (
        <g fill="none" stroke="currentColor" strokeWidth="1.35" strokeLinecap="round" strokeLinejoin="round">
          <path d="M44 58 H92 C90 80, 78 90, 68 90 C58 90, 46 80, 44 58 Z" fill="currentColor" fillOpacity="0.08" />
          <path d="M91 63 C101 63, 101 77, 89 78" />
          <ellipse cx="68" cy="95" rx="28" ry="4" strokeOpacity="0.55" />
          {/* Delicate Botanical Sprig */}
          <path d="M68 50 C68 38, 68 30, 68 24" strokeOpacity="0.6" />
          <path d="M68 42 C57 40, 53 31, 58 25 C64 28, 68 35, 68 42 Z" fill="currentColor" fillOpacity="0.18" />
          <path d="M68 36 C79 34, 83 25, 78 19 C72 22, 68 29, 68 36 Z" fill="currentColor" fillOpacity="0.18" />
        </g>
      )}

      {theme.vessel === 'cheesecake_slice' && (
        <g fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
          {/* Slice Wedge */}
          <path d="M36 80 L96 86 L98 62 L64 42 L36 60 Z" fill="currentColor" fillOpacity="0.09" />
          {/* Biscuit Crust */}
          <line x1="36" y1="73" x2="96" y2="79" stroke="var(--accent-warm)" strokeOpacity="0.72" strokeWidth="1.3" />
          {/* Top Glaze Line */}
          <line x1="36" y1="60" x2="98" y2="62" strokeOpacity="0.7" />
          {/* Stoneware Plate */}
          <ellipse cx="68" cy="94" rx="42" ry="6" strokeOpacity="0.45" />
          {/* Garnish Accent */}
          {theme.garnish === 'berry' && (
            <>
              <circle cx="67" cy="48" r="3.5" fill="currentColor" fillOpacity="0.3" />
              <circle cx="75" cy="51" r="3" fill="currentColor" fillOpacity="0.22" />
            </>
          )}
          {theme.garnish === 'pistachio' && (
            <>
              <ellipse cx="67" cy="48" rx="4" ry="2.5" transform="rotate(-18 67 48)" fill="currentColor" fillOpacity="0.28" />
              <circle cx="76" cy="51" r="1.8" fill="var(--accent-warm)" fillOpacity="0.5" />
            </>
          )}
          {theme.garnish === 'lemon' && (
            <path d="M62 48 A6 6 0 0 1 74 50 Z" fill="var(--accent-warm)" fillOpacity="0.28" />
          )}
        </g>
      )}
    </svg>
  );
}

export const ProductVisual: React.FC<ProductVisualProps> = ({
  item,
  className = '',
  aspectClass = 'aspect-[4/3]',
  priority = false,
}) => {
  const [imgError, setImgError] = useState(false);
  const theme = PLATE_THEMES[item.artworkVariant];
  const hasValidPhoto = Boolean(item.image && !imgError);

  return (
    <div
      className={`relative overflow-hidden bg-[var(--bg-surface-alt)] ${aspectClass} ${className}`}
    >
      {hasValidPhoto ? (
        <>
          <img
            src={item.image}
            alt={`${item.nameFa} — ${item.nameEn} کافه فلورانس`}
            width={800}
            height={600}
            loading={priority ? 'eager' : 'lazy'}
            decoding="async"
            referrerPolicy="no-referrer"
            onError={() => setImgError(true)}
            className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0D1714]/38 via-transparent to-transparent" />
        </>
      ) : (
        <div
          className="relative flex h-full w-full flex-col items-center justify-between bg-[radial-gradient(circle_at_50%_42%,rgba(51,131,122,0.14)_0%,var(--bg-surface-alt)_62%,var(--bg-canvas)_100%)] p-5 text-center transition-transform duration-500 ease-out group-hover:scale-[1.02]"
        >
          {/* Architectural Botanical Frame */}
          <div className="pointer-events-none absolute inset-3 border border-[var(--border-subtle)]" />
          <div className="pointer-events-none absolute inset-4 border border-[var(--accent-warm)]/30" />

          <span
            dir="ltr"
            className="font-editorial-en relative z-10 text-xs tracking-[0.22em] text-[var(--text-muted)]"
          >
            {theme.labelEn}
          </span>

          <div className="relative z-10 my-auto flex flex-col items-center gap-1.5">
            {renderBotanicalIllustration(theme)}
            <span
              dir="ltr"
              className="font-editorial-en text-base tracking-wider text-[var(--text-primary)]"
            >
              {item.nameEn}
            </span>
          </div>

          <span className="relative z-10 text-[11px] font-medium text-[var(--text-secondary)]">
            {item.tastingNotes || item.subCategoryLabel}
          </span>
        </div>
      )}
    </div>
  );
};
