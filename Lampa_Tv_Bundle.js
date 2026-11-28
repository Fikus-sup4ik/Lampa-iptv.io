/*!
 * LAMPA TV v1.0.0 — Full IPTV Cinema Plugin for Lampa
 * Built from modular source tree (src/, css/, templates/)
 * ES5-compatible for Smart TV (WebOS, Tizen), Android TV, Desktop & Mobile
 * License: MIT
 */
(function (global) {
    'use strict';
    if (global.__lampa_tv_bundle_loaded) return;
    global.__lampa_tv_bundle_loaded = true;

    // Inject bundled CSS
    if (typeof document !== "undefined" && !document.getElementById("lampa-tv-styles")) {
        var style = document.createElement("style");
        style.id = "lampa-tv-styles";
        style.textContent = "/* css/theme.css */\n/* ==========================================================================\n * LAMPA TV — Visual Theme Tokens (Cinematic Dark + Turquoise Identity)\n * ========================================================================== */\n\n:root {\n    --ltv-bg-deep: #070b11;\n    --ltv-bg-base: #0c121b;\n    --ltv-bg-elevated: rgba(18, 27, 40, 0.86);\n    --ltv-bg-glass: rgba(14, 22, 33, 0.78);\n    --ltv-bg-card: rgba(22, 33, 48, 0.72);\n    --ltv-bg-card-hover: rgba(27, 44, 62, 0.92);\n\n    --ltv-accent: #18d4c6;\n    --ltv-accent-bright: #3ff2e4;\n    --ltv-accent-deep: #0b9b96;\n    --ltv-accent-soft: rgba(24, 212, 198, 0.16);\n    --ltv-accent-glow: rgba(24, 212, 198, 0.42);\n\n    --ltv-text-primary: #f2f7fa;\n    --ltv-text-secondary: #a6bac9;\n    --ltv-text-muted: #6e8396;\n    --ltv-text-on-accent: #051618;\n\n    --ltv-border: rgba(154, 184, 209, 0.14);\n    --ltv-border-strong: rgba(24, 212, 198, 0.55);\n\n    --ltv-live: #ff4757;\n    --ltv-success: #2ed573;\n    --ltv-warning: #ffa502;\n    --ltv-danger: #ff5c6c;\n    --ltv-fav: #ffd32a;\n\n    --ltv-radius-sm: 8px;\n    --ltv-radius-md: 14px;\n    --ltv-radius-lg: 20px;\n\n    --ltv-shadow-lg: 0 18px 46px rgba(0, 0, 0, 0.55);\n    --ltv-shadow-focus: 0 0 0 2px var(--ltv-accent), 0 10px 28px rgba(24, 212, 198, 0.28);\n\n    --ltv-font: \"Segoe UI\", -apple-system, BlinkMacSystemFont, Roboto, Arial, sans-serif;\n}\n\n.ltv-root {\n    position: relative;\n    width: 100%;\n    min-height: 100vh;\n    background:\n        radial-gradient(circle at 82% 12%, rgba(24, 212, 198, 0.14) 0%, rgba(7, 11, 17, 0) 46%),\n        radial-gradient(circle at 12% 88%, rgba(14, 108, 134, 0.16) 0%, rgba(7, 11, 17, 0) 50%),\n        linear-gradient(160deg, var(--ltv-bg-deep) 0%, var(--ltv-bg-base) 100%);\n    color: var(--ltv-text-primary);\n    font-family: var(--ltv-font);\n    box-sizing: border-box;\n    overflow: hidden;\n}\n\n.ltv-root *,\n.ltv-root *::before,\n.ltv-root *::after {\n    box-sizing: border-box;\n}\n\n/* Compact / TV density modifier */\n.ltv-root.ltv-compact {\n    font-size: 0.92em;\n}\n\n\n/* css/layout.css */\n/* ==========================================================================\n * LAMPA TV — Layout & Component Styles\n * ========================================================================== */\n\n.ltv-shell {\n    display: flex;\n    flex-direction: column;\n    height: 100vh;\n    width: 100%;\n    padding: 1.1em 1.8em 1.2em;\n    gap: 1em;\n}\n\n/* --- Top Header & Horizontal Navigation --- */\n.ltv-header {\n    display: flex;\n    align-items: center;\n    justify-content: space-between;\n    gap: 1.4em;\n    padding: 0.65em 1.1em;\n    background: var(--ltv-bg-glass);\n    border: 1px solid var(--ltv-border);\n    border-radius: var(--ltv-radius-lg);\n    backdrop-filter: blur(14px);\n    -webkit-backdrop-filter: blur(14px);\n    flex-shrink: 0;\n}\n\n.ltv-brand {\n    display: flex;\n    align-items: center;\n    gap: 0.65em;\n    flex-shrink: 0;\n}\n\n.ltv-brand__mark {\n    width: 2.1em;\n    height: 2.1em;\n    border-radius: 10px;\n    background: linear-gradient(135deg, var(--ltv-accent-bright), var(--ltv-accent-deep));\n    display: flex;\n    align-items: center;\n    justify-content: center;\n    box-shadow: 0 4px 16px var(--ltv-accent-glow);\n}\n\n.ltv-brand__title {\n    font-size: 1.22em;\n    font-weight: 800;\n    letter-spacing: 0.08em;\n    color: var(--ltv-text-primary);\n}\n\n.ltv-brand__badge {\n    font-size: 0.78em;\n    font-weight: 800;\n    color: var(--ltv-accent-bright);\n    background: var(--ltv-accent-soft);\n    border: 1px solid var(--ltv-border-strong);\n    padding: 0.18em 0.55em;\n    border-radius: 6px;\n    letter-spacing: 0.08em;\n}\n\n.ltv-nav {\n    display: flex;\n    align-items: center;\n    gap: 0.45em;\n    flex: 1;\n    justify-content: center;\n    overflow-x: auto;\n    scrollbar-width: none;\n}\n\n.ltv-nav::-webkit-scrollbar {\n    display: none;\n}\n\n.ltv-nav__item {\n    position: relative;\n    padding: 0.6em 1.05em;\n    border-radius: 11px;\n    font-size: 0.96em;\n    font-weight: 700;\n    letter-spacing: 0.05em;\n    color: var(--ltv-text-secondary);\n    cursor: pointer;\n    white-space: nowrap;\n    border: 1px solid transparent;\n    transition: background 0.2s ease, color 0.2s ease, transform 0.2s ease, box-shadow 0.2s ease, border-color 0.2s ease;\n}\n\n.ltv-nav__item:hover {\n    color: var(--ltv-text-primary);\n    background: rgba(255, 255, 255, 0.06);\n}\n\n.ltv-nav__item.is-active {\n    color: var(--ltv-accent-bright);\n    background: var(--ltv-accent-soft);\n    border-color: rgba(24, 212, 198, 0.42);\n}\n\n.ltv-nav__item.is-active::after {\n    content: \"\";\n    position: absolute;\n    left: 20%;\n    right: 20%;\n    bottom: 0.2em;\n    height: 3px;\n    border-radius: 3px;\n    background: var(--ltv-accent-bright);\n    box-shadow: 0 0 10px var(--ltv-accent-glow);\n}\n\n.ltv-nav__item.ltv-focus {\n    background: linear-gradient(135deg, var(--ltv-accent), var(--ltv-accent-deep));\n    color: var(--ltv-text-on-accent);\n    border-color: var(--ltv-accent-bright);\n    box-shadow: var(--ltv-shadow-focus);\n    transform: translateY(-1px) scale(1.03);\n}\n\n.ltv-nav__item.ltv-focus::after {\n    display: none;\n}\n\n.ltv-header__tools {\n    display: flex;\n    align-items: center;\n    gap: 0.55em;\n    flex-shrink: 0;\n}\n\n.ltv-tool-btn {\n    display: inline-flex;\n    align-items: center;\n    gap: 0.45em;\n    padding: 0.52em 0.85em;\n    border-radius: 10px;\n    background: rgba(255, 255, 255, 0.06);\n    border: 1px solid var(--ltv-border);\n    color: var(--ltv-text-primary);\n    font-size: 0.88em;\n    font-weight: 600;\n    cursor: pointer;\n    transition: all 0.2s ease;\n}\n\n.ltv-tool-btn:hover {\n    background: rgba(255, 255, 255, 0.12);\n}\n\n.ltv-tool-btn.ltv-focus {\n    background: var(--ltv-accent);\n    color: var(--ltv-text-on-accent);\n    border-color: var(--ltv-accent-bright);\n    box-shadow: var(--ltv-shadow-focus);\n}\n\n.ltv-clock {\n    font-size: 1.05em;\n    font-weight: 700;\n    color: var(--ltv-text-secondary);\n    padding-left: 0.4em;\n    min-width: 3.4em;\n    text-align: right;\n}\n\n/* --- Main Stage --- */\n.ltv-stage {\n    flex: 1;\n    min-height: 0;\n    position: relative;\n    overflow: hidden;\n}\n\n/* --- TV Section: Two-Zone Split --- */\n.ltv-tv {\n    display: flex;\n    gap: 1.25em;\n    height: 100%;\n    min-height: 0;\n}\n\n.ltv-tv__left {\n    width: 46%;\n    min-width: 340px;\n    max-width: 620px;\n    display: flex;\n    flex-direction: column;\n    gap: 0.75em;\n    min-height: 0;\n}\n\n.ltv-tv__right {\n    flex: 1;\n    min-width: 0;\n    display: flex;\n    flex-direction: column;\n    gap: 0.85em;\n    min-height: 0;\n}\n\n/* Category Pills Row */\n.ltv-cats {\n    display: flex;\n    align-items: center;\n    gap: 0.45em;\n    overflow-x: auto;\n    padding: 0.25em 0.15em;\n    scrollbar-width: none;\n    flex-shrink: 0;\n}\n\n.ltv-cats::-webkit-scrollbar {\n    display: none;\n}\n\n.ltv-cat-pill {\n    padding: 0.45em 0.88em;\n    border-radius: 999px;\n    background: var(--ltv-bg-card);\n    border: 1px solid var(--ltv-border);\n    color: var(--ltv-text-secondary);\n    font-size: 0.86em;\n    font-weight: 600;\n    white-space: nowrap;\n    cursor: pointer;\n    transition: all 0.18s ease;\n}\n\n.ltv-cat-pill.is-active {\n    background: var(--ltv-accent-soft);\n    border-color: var(--ltv-border-strong);\n    color: var(--ltv-accent-bright);\n}\n\n.ltv-cat-pill.ltv-focus {\n    background: var(--ltv-accent);\n    color: var(--ltv-text-on-accent);\n    border-color: var(--ltv-accent-bright);\n    box-shadow: var(--ltv-shadow-focus);\n}\n\n.ltv-cat-pill__count {\n    opacity: 0.72;\n    margin-left: 0.35em;\n    font-size: 0.9em;\n}\n\n/* Search & Active Filter Bar */\n.ltv-list-meta {\n    display: flex;\n    align-items: center;\n    justify-content: space-between;\n    gap: 0.6em;\n    padding: 0 0.2em;\n    font-size: 0.84em;\n    color: var(--ltv-text-muted);\n    flex-shrink: 0;\n}\n\n.ltv-list-meta__playlist {\n    color: var(--ltv-accent-bright);\n    font-weight: 600;\n    overflow: hidden;\n    text-overflow: ellipsis;\n    white-space: nowrap;\n}\n\n/* Channel List */\n.ltv-channels {\n    flex: 1;\n    min-height: 0;\n    overflow-y: auto;\n    display: flex;\n    flex-direction: column;\n    gap: 0.48em;\n    padding: 0.2em 0.35em 0.6em 0.15em;\n    scrollbar-width: thin;\n    scrollbar-color: rgba(24, 212, 198, 0.35) transparent;\n}\n\n.ltv-channel {\n    display: flex;\n    align-items: center;\n    gap: 0.8em;\n    padding: 0.62em 0.85em;\n    border-radius: var(--ltv-radius-md);\n    background: var(--ltv-bg-card);\n    border: 1px solid var(--ltv-border);\n    cursor: pointer;\n    transition: background 0.18s ease, border-color 0.18s ease, transform 0.18s ease, box-shadow 0.18s ease;\n    flex-shrink: 0;\n}\n\n.ltv-channel:hover {\n    background: var(--ltv-bg-card-hover);\n}\n\n.ltv-channel.is-selected {\n    background: rgba(24, 212, 198, 0.14);\n    border-color: rgba(24, 212, 198, 0.52);\n}\n\n.ltv-channel.ltv-focus {\n    background: linear-gradient(90deg, rgba(24, 212, 198, 0.28) 0%, rgba(18, 46, 58, 0.92) 100%);\n    border-color: var(--ltv-accent-bright);\n    box-shadow: var(--ltv-shadow-focus);\n    transform: translateX(4px);\n}\n\n.ltv-channel__num {\n    width: 2.35em;\n    text-align: center;\n    font-size: 0.92em;\n    font-weight: 800;\n    color: var(--ltv-text-muted);\n    flex-shrink: 0;\n}\n\n.ltv-channel.is-selected .ltv-channel__num,\n.ltv-channel.ltv-focus .ltv-channel__num {\n    color: var(--ltv-accent-bright);\n}\n\n.ltv-channel__logo {\n    width: 3.1em;\n    height: 2.25em;\n    border-radius: 8px;\n    background: rgba(255, 255, 255, 0.08);\n    display: flex;\n    align-items: center;\n    justify-content: center;\n    overflow: hidden;\n    flex-shrink: 0;\n    padding: 0.2em;\n}\n\n.ltv-channel__logo img {\n    max-width: 100%;\n    max-height: 100%;\n    object-fit: contain;\n    display: block;\n}\n\n.ltv-channel__logo-fallback {\n    font-size: 0.78em;\n    font-weight: 800;\n    color: var(--ltv-accent-bright);\n    letter-spacing: 0.04em;\n}\n\n.ltv-channel__info {\n    flex: 1;\n    min-width: 0;\n    display: flex;\n    flex-direction: column;\n    gap: 0.18em;\n}\n\n.ltv-channel__name {\n    font-size: 0.98em;\n    font-weight: 700;\n    color: var(--ltv-text-primary);\n    white-space: nowrap;\n    overflow: hidden;\n    text-overflow: ellipsis;\n}\n\n.ltv-channel__epg {\n    font-size: 0.8em;\n    color: var(--ltv-text-secondary);\n    white-space: nowrap;\n    overflow: hidden;\n    text-overflow: ellipsis;\n}\n\n.ltv-channel__badges {\n    display: flex;\n    align-items: center;\n    gap: 0.45em;\n    flex-shrink: 0;\n}\n\n.ltv-playing-eq {\n    display: none;\n    align-items: flex-end;\n    gap: 2px;\n    height: 14px;\n}\n\n.ltv-channel.is-playing .ltv-playing-eq {\n    display: inline-flex;\n}\n\n.ltv-playing-eq span {\n    width: 3px;\n    border-radius: 2px;\n    background: var(--ltv-accent-bright);\n}\n\n.ltv-fav-btn {\n    width: 2em;\n    height: 2em;\n    border-radius: 8px;\n    display: inline-flex;\n    align-items: center;\n    justify-content: center;\n    color: var(--ltv-text-muted);\n    background: rgba(255, 255, 255, 0.05);\n    border: 1px solid transparent;\n    cursor: pointer;\n    transition: all 0.16s ease;\n}\n\n.ltv-fav-btn.is-fav {\n    color: var(--ltv-fav);\n    background: rgba(255, 211, 42, 0.14);\n}\n\n.ltv-fav-btn:hover {\n    border-color: var(--ltv-border-strong);\n}\n\n/* --- Right Panel: TV Preview Screen + EPG Details --- */\n.ltv-preview-screen {\n    position: relative;\n    width: 100%;\n    aspect-ratio: 16 / 9;\n    max-height: 52vh;\n    border-radius: var(--ltv-radius-lg);\n    background: #03060a;\n    border: 1px solid rgba(24, 212, 198, 0.28);\n    overflow: hidden;\n    box-shadow: var(--ltv-shadow-lg);\n    flex-shrink: 0;\n}\n\n.ltv-preview-video {\n    width: 100%;\n    height: 100%;\n    object-fit: contain;\n    background: #000;\n    display: block;\n}\n\n.ltv-preview-overlay {\n    position: absolute;\n    inset: 0;\n    display: flex;\n    flex-direction: column;\n    align-items: center;\n    justify-content: center;\n    gap: 0.65em;\n    background: radial-gradient(circle at center, rgba(12, 22, 34, 0.72), rgba(4, 8, 13, 0.92));\n    text-align: center;\n    padding: 1.2em;\n    transition: opacity 0.25s ease;\n}\n\n.ltv-preview-overlay.is-hidden {\n    opacity: 0;\n    pointer-events: none;\n}\n\n.ltv-preview-topbar {\n    position: absolute;\n    top: 0.75em;\n    left: 0.85em;\n    right: 0.85em;\n    display: flex;\n    align-items: center;\n    justify-content: space-between;\n    pointer-events: none;\n}\n\n.ltv-live-pill {\n    display: inline-flex;\n    align-items: center;\n    gap: 0.4em;\n    padding: 0.25em 0.65em;\n    border-radius: 999px;\n    background: rgba(8, 14, 22, 0.76);\n    border: 1px solid rgba(255, 71, 87, 0.5);\n    font-size: 0.76em;\n    font-weight: 800;\n    letter-spacing: 0.08em;\n    color: #fff;\n}\n\n.ltv-live-dot {\n    width: 7px;\n    height: 7px;\n    border-radius: 50%;\n    background: var(--ltv-live);\n}\n\n.ltv-stream-badge {\n    padding: 0.25em 0.65em;\n    border-radius: 8px;\n    background: rgba(8, 14, 22, 0.76);\n    border: 1px solid var(--ltv-border);\n    font-size: 0.75em;\n    font-weight: 700;\n    color: var(--ltv-accent-bright);\n}\n\n/* EPG Info Card below Preview */\n.ltv-epg-card {\n    flex: 1;\n    min-height: 0;\n    display: flex;\n    flex-direction: column;\n    gap: 0.65em;\n    padding: 1.05em 1.25em;\n    border-radius: var(--ltv-radius-lg);\n    background: var(--ltv-bg-elevated);\n    border: 1px solid var(--ltv-border);\n    overflow-y: auto;\n}\n\n.ltv-epg-head {\n    display: flex;\n    align-items: center;\n    justify-content: space-between;\n    gap: 1em;\n}\n\n.ltv-epg-channel-title {\n    font-size: 1.25em;\n    font-weight: 800;\n    color: var(--ltv-text-primary);\n}\n\n.ltv-epg-actions {\n    display: flex;\n    align-items: center;\n    gap: 0.55em;\n    flex-shrink: 0;\n}\n\n.ltv-btn-primary {\n    display: inline-flex;\n    align-items: center;\n    gap: 0.5em;\n    padding: 0.62em 1.2em;\n    border-radius: 11px;\n    background: linear-gradient(135deg, var(--ltv-accent), var(--ltv-accent-deep));\n    color: var(--ltv-text-on-accent);\n    font-size: 0.92em;\n    font-weight: 800;\n    border: 1px solid var(--ltv-accent-bright);\n    cursor: pointer;\n    transition: all 0.2s ease;\n}\n\n.ltv-btn-primary:hover,\n.ltv-btn-primary.ltv-focus {\n    background: linear-gradient(135deg, var(--ltv-accent-bright), var(--ltv-accent));\n    box-shadow: var(--ltv-shadow-focus);\n    transform: translateY(-1px) scale(1.02);\n}\n\n.ltv-btn-secondary {\n    display: inline-flex;\n    align-items: center;\n    gap: 0.45em;\n    padding: 0.62em 1em;\n    border-radius: 11px;\n    background: rgba(255, 255, 255, 0.07);\n    color: var(--ltv-text-primary);\n    font-size: 0.9em;\n    font-weight: 600;\n    border: 1px solid var(--ltv-border);\n    cursor: pointer;\n    transition: all 0.2s ease;\n}\n\n.ltv-btn-secondary:hover {\n    background: rgba(255, 255, 255, 0.13);\n}\n\n.ltv-btn-secondary.ltv-focus {\n    background: var(--ltv-accent);\n    color: var(--ltv-text-on-accent);\n    border-color: var(--ltv-accent-bright);\n    box-shadow: var(--ltv-shadow-focus);\n}\n\n.ltv-btn-danger {\n    background: rgba(255, 92, 108, 0.15);\n    border-color: rgba(255, 92, 108, 0.45);\n    color: #ff99a4;\n}\n\n.ltv-btn-danger.ltv-focus {\n    background: var(--ltv-danger);\n    color: #fff;\n    border-color: #ff8e99;\n}\n\n.ltv-epg-now {\n    display: flex;\n    flex-direction: column;\n    gap: 0.35em;\n}\n\n.ltv-epg-now__row {\n    display: flex;\n    align-items: baseline;\n    justify-content: space-between;\n    gap: 1em;\n}\n\n.ltv-epg-now__title {\n    font-size: 1.05em;\n    font-weight: 700;\n    color: var(--ltv-accent-bright);\n}\n\n.ltv-epg-now__time {\n    font-size: 0.88em;\n    font-weight: 700;\n    color: var(--ltv-text-secondary);\n    white-space: nowrap;\n}\n\n.ltv-epg-now__desc {\n    font-size: 0.85em;\n    color: var(--ltv-text-secondary);\n    line-height: 1.4;\n    display: -webkit-box;\n    -webkit-line-clamp: 2;\n    -webkit-box-orient: vertical;\n    overflow: hidden;\n}\n\n.ltv-progress {\n    width: 100%;\n    height: 6px;\n    border-radius: 999px;\n    background: rgba(255, 255, 255, 0.1);\n    overflow: hidden;\n}\n\n.ltv-progress__bar {\n    height: 100%;\n    width: 0%;\n    border-radius: 999px;\n    background: linear-gradient(90deg, var(--ltv-accent-deep), var(--ltv-accent-bright));\n    transition: width 0.4s ease;\n}\n\n.ltv-epg-next {\n    display: flex;\n    align-items: center;\n    gap: 0.6em;\n    font-size: 0.86em;\n    color: var(--ltv-text-secondary);\n    padding-top: 0.25em;\n    border-top: 1px solid var(--ltv-border);\n}\n\n.ltv-epg-next__label {\n    color: var(--ltv-text-muted);\n    font-weight: 700;\n    text-transform: uppercase;\n    font-size: 0.82em;\n    letter-spacing: 0.06em;\n}\n\n.ltv-epg-schedule {\n    display: flex;\n    flex-direction: column;\n    gap: 0.28em;\n    margin-top: 0.2em;\n}\n\n.ltv-epg-slot {\n    display: flex;\n    align-items: center;\n    gap: 0.75em;\n    font-size: 0.82em;\n    color: var(--ltv-text-secondary);\n    padding: 0.22em 0.45em;\n    border-radius: 6px;\n    background: rgba(255, 255, 255, 0.03);\n}\n\n.ltv-epg-slot__time {\n    color: var(--ltv-accent);\n    font-weight: 700;\n    min-width: 6.2em;\n}\n\n/* --- VOD Sections (КІНО / ПРЕМ'ЄРИ / СЕРІАЛИ / МУЛЬТФІЛЬМИ) --- */\n.ltv-vod {\n    display: flex;\n    flex-direction: column;\n    gap: 0.85em;\n    height: 100%;\n    min-height: 0;\n}\n\n.ltv-vod__toolbar {\n    display: flex;\n    align-items: center;\n    justify-content: space-between;\n    gap: 1em;\n    flex-shrink: 0;\n}\n\n.ltv-vod__grid {\n    flex: 1;\n    min-height: 0;\n    overflow-y: auto;\n    display: grid;\n    grid-template-columns: repeat(auto-fill, minmax(175px, 1fr));\n    gap: 1.05em;\n    padding: 0.35em 0.4em 1.2em 0.2em;\n    align-content: start;\n}\n\n.ltv-card {\n    display: flex;\n    flex-direction: column;\n    border-radius: var(--ltv-radius-md);\n    background: var(--ltv-bg-card);\n    border: 1px solid var(--ltv-border);\n    overflow: hidden;\n    cursor: pointer;\n    transition: transform 0.2s ease, border-color 0.2s ease, box-shadow 0.2s ease;\n}\n\n.ltv-card:hover {\n    transform: translateY(-3px);\n    border-color: rgba(24, 212, 198, 0.45);\n}\n\n.ltv-card.ltv-focus {\n    transform: translateY(-4px) scale(1.03);\n    border-color: var(--ltv-accent-bright);\n    box-shadow: var(--ltv-shadow-focus);\n}\n\n.ltv-card__poster {\n    position: relative;\n    width: 100%;\n    aspect-ratio: 2 / 3;\n    background: linear-gradient(145deg, #132030, #0a111a);\n    overflow: hidden;\n    display: flex;\n    align-items: center;\n    justify-content: center;\n}\n\n.ltv-card__poster img {\n    width: 100%;\n    height: 100%;\n    object-fit: cover;\n    display: block;\n}\n\n.ltv-card__poster-fallback {\n    padding: 1em;\n    text-align: center;\n    font-weight: 800;\n    font-size: 0.95em;\n    color: var(--ltv-accent-bright);\n    opacity: 0.85;\n}\n\n.ltv-card__badge {\n    position: absolute;\n    top: 0.55em;\n    left: 0.55em;\n    padding: 0.2em 0.5em;\n    border-radius: 6px;\n    background: rgba(7, 11, 17, 0.84);\n    border: 1px solid var(--ltv-border-strong);\n    color: var(--ltv-accent-bright);\n    font-size: 0.72em;\n    font-weight: 800;\n}\n\n.ltv-card__rating {\n    position: absolute;\n    top: 0.55em;\n    right: 0.55em;\n    padding: 0.2em 0.48em;\n    border-radius: 6px;\n    background: rgba(7, 11, 17, 0.84);\n    color: var(--ltv-fav);\n    font-size: 0.72em;\n    font-weight: 800;\n}\n\n.ltv-card__body {\n    padding: 0.72em 0.78em 0.85em;\n    display: flex;\n    flex-direction: column;\n    gap: 0.28em;\n}\n\n.ltv-card__title {\n    font-size: 0.92em;\n    font-weight: 700;\n    color: var(--ltv-text-primary);\n    display: -webkit-box;\n    -webkit-line-clamp: 2;\n    -webkit-box-orient: vertical;\n    overflow: hidden;\n}\n\n.ltv-card__meta {\n    font-size: 0.78em;\n    color: var(--ltv-text-secondary);\n}\n\n/* --- Playlists Manager Section --- */\n.ltv-playlists {\n    display: flex;\n    flex-direction: column;\n    gap: 1em;\n    height: 100%;\n    min-height: 0;\n    overflow-y: auto;\n    padding-right: 0.35em;\n}\n\n.ltv-playlists__actions {\n    display: flex;\n    flex-wrap: wrap;\n    align-items: center;\n    gap: 0.65em;\n    flex-shrink: 0;\n}\n\n.ltv-playlists__grid {\n    display: grid;\n    grid-template-columns: repeat(auto-fill, minmax(340px, 1fr));\n    gap: 1em;\n}\n\n.ltv-pl-card {\n    display: flex;\n    flex-direction: column;\n    gap: 0.7em;\n    padding: 1.15em 1.25em;\n    border-radius: var(--ltv-radius-lg);\n    background: var(--ltv-bg-elevated);\n    border: 1px solid var(--ltv-border);\n    transition: border-color 0.2s ease, box-shadow 0.2s ease;\n}\n\n.ltv-pl-card.is-active {\n    border-color: var(--ltv-border-strong);\n    background: linear-gradient(160deg, rgba(24, 212, 198, 0.12), rgba(18, 27, 40, 0.92));\n}\n\n.ltv-pl-card__head {\n    display: flex;\n    align-items: flex-start;\n    justify-content: space-between;\n    gap: 0.7em;\n}\n\n.ltv-pl-card__name {\n    font-size: 1.1em;\n    font-weight: 800;\n    color: var(--ltv-text-primary);\n}\n\n.ltv-pl-card__status {\n    font-size: 0.76em;\n    font-weight: 800;\n    padding: 0.24em 0.62em;\n    border-radius: 999px;\n    white-space: nowrap;\n}\n\n.ltv-pl-card__status.is-ok {\n    background: rgba(46, 213, 115, 0.16);\n    color: var(--ltv-success);\n}\n\n.ltv-pl-card__status.is-err {\n    background: rgba(255, 92, 108, 0.16);\n    color: var(--ltv-danger);\n}\n\n.ltv-pl-card__status.is-loading {\n    background: rgba(255, 165, 2, 0.16);\n    color: var(--ltv-warning);\n}\n\n.ltv-pl-card__stats {\n    display: grid;\n    grid-template-columns: repeat(2, 1fr);\n    gap: 0.45em 0.9em;\n    font-size: 0.85em;\n    color: var(--ltv-text-secondary);\n}\n\n.ltv-pl-card__stats strong {\n    color: var(--ltv-text-primary);\n}\n\n.ltv-pl-card__url {\n    font-size: 0.78em;\n    color: var(--ltv-text-muted);\n    overflow: hidden;\n    text-overflow: ellipsis;\n    white-space: nowrap;\n}\n\n.ltv-pl-card__btns {\n    display: flex;\n    flex-wrap: wrap;\n    gap: 0.5em;\n    margin-top: 0.25em;\n}\n\n.ltv-epg-box {\n    padding: 1.1em 1.25em;\n    border-radius: var(--ltv-radius-lg);\n    background: var(--ltv-bg-card);\n    border: 1px solid var(--ltv-border);\n    display: flex;\n    flex-wrap: wrap;\n    align-items: center;\n    justify-content: space-between;\n    gap: 0.9em;\n}\n\n/* --- Empty / Onboarding State --- */\n.ltv-empty {\n    display: flex;\n    flex-direction: column;\n    align-items: center;\n    justify-content: center;\n    text-align: center;\n    gap: 0.85em;\n    padding: 2.8em 2em;\n    border-radius: var(--ltv-radius-lg);\n    background: var(--ltv-bg-elevated);\n    border: 1px dashed rgba(24, 212, 198, 0.35);\n    margin: auto;\n    max-width: 560px;\n}\n\n.ltv-empty__title {\n    font-size: 1.28em;\n    font-weight: 800;\n    color: var(--ltv-text-primary);\n}\n\n.ltv-empty__text {\n    font-size: 0.94em;\n    color: var(--ltv-text-secondary);\n    line-height: 1.5;\n}\n\n/* --- Responsive Adaptations --- */\n@media (max-width: 980px) {\n    .ltv-shell {\n        padding: 0.75em 0.9em;\n    }\n    .ltv-header {\n        flex-wrap: wrap;\n        gap: 0.65em;\n    }\n    .ltv-tv {\n        flex-direction: column-reverse;\n        overflow-y: auto;\n    }\n    .ltv-tv__left {\n        width: 100%;\n        max-width: none;\n        min-width: 0;\n        height: 48vh;\n    }\n    .ltv-preview-screen {\n        max-height: 34vh;\n    }\n}\n\n\n/* css/animations.css */\n/* ==========================================================================\n * LAMPA TV — Animations, Loaders & Focus Micro-Interactions\n * ========================================================================== */\n\n@keyframes ltvFadeSlide {\n    from {\n        opacity: 0;\n        transform: translateY(10px);\n    }\n    to {\n        opacity: 1;\n        transform: translateY(0);\n    }\n}\n\n@keyframes ltvSpin {\n    from {\n        transform: rotate(0deg);\n    }\n    to {\n        transform: rotate(360deg);\n    }\n}\n\n@keyframes ltvPulseLive {\n    0%, 100% {\n        opacity: 1;\n        transform: scale(1);\n    }\n    50% {\n        opacity: 0.45;\n        transform: scale(0.8);\n    }\n}\n\n@keyframes ltvEqBar {\n    0%, 100% {\n        height: 4px;\n    }\n    50% {\n        height: 14px;\n    }\n}\n\n.ltv-section-enter {\n    animation: ltvFadeSlide 0.26s cubic-bezier(0.2, 0.8, 0.2, 1) both;\n}\n\n.ltv-card-enter {\n    animation: ltvFadeSlide 0.24s ease-out both;\n}\n\n.ltv-spinner {\n    width: 38px;\n    height: 38px;\n    border-radius: 50%;\n    border: 3px solid rgba(24, 212, 198, 0.2);\n    border-top-color: var(--ltv-accent-bright);\n    animation: ltvSpin 0.85s linear infinite;\n}\n\n.ltv-live-dot {\n    animation: ltvPulseLive 1.6s ease-in-out infinite;\n}\n\n.ltv-playing-eq span:nth-child(1) {\n    animation: ltvEqBar 0.85s ease-in-out infinite;\n}\n\n.ltv-playing-eq span:nth-child(2) {\n    animation: ltvEqBar 0.85s ease-in-out 0.22s infinite;\n}\n\n.ltv-playing-eq span:nth-child(3) {\n    animation: ltvEqBar 0.85s ease-in-out 0.44s infinite;\n}\n\n/* Reduced motion / Smart TV low-power mode */\n.ltv-root.ltv-no-anim *,\n.ltv-root.ltv-no-anim *::before,\n.ltv-root.ltv-no-anim *::after {\n    animation: none !important;\n    transition: none !important;\n}\n";
        (document.head || document.getElementsByTagName("head")[0]).appendChild(style);
    }
})(typeof window !== "undefined" ? window : global);

// ===== MODULE: src/core/namespace.js =====
(function (global) {
    'use strict';

    var LampaTV = global.LampaTV = global.LampaTV || {};

    LampaTV.VERSION = '1.0.0';
    LampaTV.PLUGIN_ID = 'lampa_tv';
    LampaTV.PLUGIN_NAME = 'LAMPA TV';

    LampaTV.SECTIONS = [
        { id: 'tv', label: 'ТБ' },
        { id: 'movies', label: 'КІНО' },
        { id: 'premieres', label: 'ПРЕМ’ЄРИ' },
        { id: 'series', label: 'СЕРІАЛИ' },
        { id: 'cartoons', label: 'МУЛЬТФІЛЬМИ' },
        { id: 'playlists', label: 'ПЛЕЙЛИСТИ' }
    ];

    LampaTV.Utils = {
        escapeHtml: function (str) {
            if (str === null || str === undefined) return '';
            return String(str)
                .replace(/&/g, '&amp;')
                .replace(/</g, '&lt;')
                .replace(/>/g, '&gt;')
                .replace(/"/g, '&quot;')
                .replace(/'/g, '&#39;');
        },

        trim: function (str) {
            return str ? String(str).replace(/^\s+|\s+$/g, '') : '';
        },

        debounce: function (fn, delay) {
            var timer = null;
            return function () {
                var ctx = this;
                var args = arguments;
                if (timer) clearTimeout(timer);
                timer = setTimeout(function () {
                    timer = null;
                    fn.apply(ctx, args);
                }, delay);
            };
        },

        pad2: function (num) {
            return num < 10 ? '0' + num : String(num);
        },

        formatTime: function (date) {
            if (!date) return '--:--';
            var d = (date instanceof Date) ? date : new Date(date);
            if (isNaN(d.getTime())) return '--:--';
            return LampaTV.Utils.pad2(d.getHours()) + ':' + LampaTV.Utils.pad2(d.getMinutes());
        },

        formatDateTime: function (ts) {
            if (!ts) return 'Не оновлювався';
            var d = new Date(ts);
            if (isNaN(d.getTime())) return 'Невідомо';
            return LampaTV.Utils.pad2(d.getDate()) + '.' +
                LampaTV.Utils.pad2(d.getMonth() + 1) + '.' +
                d.getFullYear() + ' ' +
                LampaTV.Utils.pad2(d.getHours()) + ':' +
                LampaTV.Utils.pad2(d.getMinutes());
        },

        generateId: function (prefix) {
            return (prefix || 'id') + '_' + Date.now().toString(36) + '_' + Math.floor(Math.random() * 100000).toString(36);
        },

        initials: function (name) {
            if (!name) return 'TV';
            var clean = String(name).replace(/[^A-Za-zА-Яа-яІіЇїЄєҐґ0-9\s]/g, ' ').replace(/\s+/g, ' ').replace(/^\s+|\s+$/g, '');
            if (!clean) return 'TV';
            var parts = clean.split(' ');
            if (parts.length >= 2) {
                return (parts[0].charAt(0) + parts[1].charAt(0)).toUpperCase();
            }
            return clean.substring(0, 3).toUpperCase();
        },

        isValidUrl: function (url) {
            if (!url || typeof url !== 'string') return false;
            return /^(https?|rtmp|rtsp|udp|rtp):\/\/.+/i.test(url.replace(/^\s+|\s+$/g, ''));
        },

        normalizeKey: function (str) {
            if (!str) return '';
            return String(str)
                .toLowerCase()
                .replace(/\s+(hd|fhd|uhd|4k|sd|ua|tv|тв)\b/gi, '')
                .replace(/[^a-zа-яіїєґ0-9]/gi, '');
        }
    };
})(typeof window !== 'undefined' ? window : global);


// ===== MODULE: src/core/events.js =====
(function (global) {
    'use strict';

    var LampaTV = global.LampaTV = global.LampaTV || {};

    function EventBus() {
        this._listeners = {};
    }

    EventBus.prototype.on = function (event, handler) {
        if (!event || typeof handler !== 'function') return;
        if (!this._listeners[event]) {
            this._listeners[event] = [];
        }
        this._listeners[event].push(handler);
    };

    EventBus.prototype.off = function (event, handler) {
        if (!this._listeners[event]) return;
        if (!handler) {
            delete this._listeners[event];
            return;
        }
        var list = this._listeners[event];
        var next = [];
        for (var i = 0; i < list.length; i++) {
            if (list[i] !== handler) next.push(list[i]);
        }
        this._listeners[event] = next;
    };

    EventBus.prototype.emit = function (event, payload) {
        var list = this._listeners[event];
        if (!list || !list.length) return;
        var copy = list.slice();
        for (var i = 0; i < copy.length; i++) {
            try {
                copy[i](payload);
            } catch (err) {
                if (typeof console !== 'undefined' && console.error) {
                    console.error('[LAMPA TV] Event handler error (' + event + '):', err);
                }
            }
        }
    };

    EventBus.prototype.clear = function () {
        this._listeners = {};
    };

    LampaTV.EventBus = EventBus;
    LampaTV.events = new EventBus();
})(typeof window !== 'undefined' ? window : global);


// ===== MODULE: src/core/storage.js =====
(function (global) {
    'use strict';

    var LampaTV = global.LampaTV = global.LampaTV || {};

    var KEYS = {
        PLAYLISTS: 'lampa_tv_playlists',
        ACTIVE_PLAYLIST: 'lampa_tv_active_playlist',
        FAVORITES: 'lampa_tv_favorites',
        LAST_CHANNEL: 'lampa_tv_last_channel',
        EPG_URL: 'lampa_tv_epg_url',
        EPG_UPDATED: 'lampa_tv_epg_updated',
        PREVIEW_ENABLED: 'lampa_tv_preview_enabled',
        PREVIEW_MUTED: 'lampa_tv_preview_muted',
        PREVIEW_DELAY: 'lampa_tv_preview_delay',
        AUTO_UPDATE_HOURS: 'lampa_tv_auto_update_hours',
        QUALITY_PREF: 'lampa_tv_quality_pref',
        UI_COMPACT: 'lampa_tv_ui_compact',
        UI_ANIMATIONS: 'lampa_tv_ui_animations',
        CORS_PROXY: 'lampa_tv_cors_proxy'
    };

    var DEFAULTS = {};
    DEFAULTS[KEYS.PLAYLISTS] = [];
    DEFAULTS[KEYS.ACTIVE_PLAYLIST] = 'all';
    DEFAULTS[KEYS.FAVORITES] = [];
    DEFAULTS[KEYS.LAST_CHANNEL] = null;
    DEFAULTS[KEYS.EPG_URL] = '';
    DEFAULTS[KEYS.EPG_UPDATED] = 0;
    DEFAULTS[KEYS.PREVIEW_ENABLED] = true;
    DEFAULTS[KEYS.PREVIEW_MUTED] = true;
    DEFAULTS[KEYS.PREVIEW_DELAY] = 600;
    DEFAULTS[KEYS.AUTO_UPDATE_HOURS] = 12;
    DEFAULTS[KEYS.QUALITY_PREF] = 'auto';
    DEFAULTS[KEYS.UI_COMPACT] = false;
    DEFAULTS[KEYS.UI_ANIMATIONS] = true;
    DEFAULTS[KEYS.CORS_PROXY] = '';

    var memoryFallback = {};

    function rawGet(key, fallback) {
        try {
            if (typeof Lampa !== 'undefined' && Lampa.Storage && typeof Lampa.Storage.get === 'function') {
                var val = Lampa.Storage.get(key, '__ltv_undef__');
                if (val !== '__ltv_undef__' && val !== null && val !== undefined) {
                    return val;
                }
                return fallback;
            }
        } catch (e) {}

        try {
            if (typeof localStorage !== 'undefined') {
                var str = localStorage.getItem(key);
                if (str === null || str === undefined) return fallback;
                return JSON.parse(str);
            }
        } catch (e2) {}

        return memoryFallback.hasOwnProperty(key) ? memoryFallback[key] : fallback;
    }

    function rawSet(key, value) {
        memoryFallback[key] = value;
        try {
            if (typeof Lampa !== 'undefined' && Lampa.Storage && typeof Lampa.Storage.set === 'function') {
                Lampa.Storage.set(key, value);
                return;
            }
        } catch (e) {}

        try {
            if (typeof localStorage !== 'undefined') {
                localStorage.setItem(key, JSON.stringify(value));
            }
        } catch (e2) {}
    }

    function parseMaybeJson(val, fallback) {
        if (val === null || val === undefined) return fallback;
        if (typeof val === 'string') {
            var trimmed = val.replace(/^\s+|\s+$/g, '');
            if ((trimmed.charAt(0) === '[' && trimmed.charAt(trimmed.length - 1) === ']') ||
                (trimmed.charAt(0) === '{' && trimmed.charAt(trimmed.length - 1) === '}')) {
                try {
                    return JSON.parse(trimmed);
                } catch (e) {
                    return fallback;
                }
            }
        }
        return val;
    }

    function toBool(val, def) {
        if (val === true || val === 'true' || val === 1 || val === '1') return true;
        if (val === false || val === 'false' || val === 0 || val === '0') return false;
        return def;
    }

    var Storage = {
        KEYS: KEYS,
        DEFAULTS: DEFAULTS,

        get: function (key, fallback) {
            var def = fallback !== undefined ? fallback : DEFAULTS[key];
            return rawGet(key, def);
        },

        set: function (key, value) {
            rawSet(key, value);
        },

        getPlaylists: function () {
            var list = parseMaybeJson(rawGet(KEYS.PLAYLISTS, []), []);
            return Array.isArray(list) ? list : [];
        },

        savePlaylists: function (playlists) {
            var clean = [];
            for (var i = 0; i < playlists.length; i++) {
                var p = playlists[i];
                clean.push({
                    id: p.id,
                    name: p.name,
                    type: p.type || 'url',
                    url: p.url || '',
                    rawContent: p.type === 'file' ? (p.rawContent || '') : '',
                    channelCount: p.channelCount || 0,
                    vodCount: p.vodCount || 0,
                    updatedAt: p.updatedAt || 0,
                    status: p.status || 'idle',
                    error: p.error || '',
                    epgUrl: p.epgUrl || ''
                });
            }
            rawSet(KEYS.PLAYLISTS, clean);
        },

        getActivePlaylistId: function () {
            return String(rawGet(KEYS.ACTIVE_PLAYLIST, 'all') || 'all');
        },

        setActivePlaylistId: function (id) {
            rawSet(KEYS.ACTIVE_PLAYLIST, id || 'all');
        },

        getFavorites: function () {
            var list = parseMaybeJson(rawGet(KEYS.FAVORITES, []), []);
            return Array.isArray(list) ? list : [];
        },

        isFavorite: function (channelKey) {
            var favs = this.getFavorites();
            return favs.indexOf(channelKey) !== -1;
        },

        toggleFavorite: function (channelKey) {
            var favs = this.getFavorites().slice();
            var idx = favs.indexOf(channelKey);
            var added = false;
            if (idx === -1) {
                favs.push(channelKey);
                added = true;
            } else {
                favs.splice(idx, 1);
            }
            rawSet(KEYS.FAVORITES, favs);
            return added;
        },

        getLastChannel: function () {
            return parseMaybeJson(rawGet(KEYS.LAST_CHANNEL, null), null);
        },

        setLastChannel: function (channel) {
            if (!channel) return;
            rawSet(KEYS.LAST_CHANNEL, {
                key: channel.key,
                name: channel.name,
                url: channel.url,
                playlistId: channel.playlistId || '',
                ts: Date.now()
            });
        },

        getEpgUrl: function () {
            return String(rawGet(KEYS.EPG_URL, '') || '').replace(/^\s+|\s+$/g, '');
        },

        setEpgUrl: function (url) {
            rawSet(KEYS.EPG_URL, (url || '').replace(/^\s+|\s+$/g, ''));
        },

        getSettings: function () {
            return {
                previewEnabled: toBool(rawGet(KEYS.PREVIEW_ENABLED, true), true),
                previewMuted: toBool(rawGet(KEYS.PREVIEW_MUTED, true), true),
                previewDelay: parseInt(rawGet(KEYS.PREVIEW_DELAY, 600), 10) || 600,
                autoUpdateHours: parseInt(rawGet(KEYS.AUTO_UPDATE_HOURS, 12), 10),
                qualityPref: String(rawGet(KEYS.QUALITY_PREF, 'auto') || 'auto'),
                uiCompact: toBool(rawGet(KEYS.UI_COMPACT, false), false),
                uiAnimations: toBool(rawGet(KEYS.UI_ANIMATIONS, true), true),
                corsProxy: String(rawGet(KEYS.CORS_PROXY, '') || '').replace(/^\s+|\s+$/g, '')
            };
        }
    };

    LampaTV.Storage = Storage;
})(typeof window !== 'undefined' ? window : global);


// ===== MODULE: src/core/network.js =====
(function (global) {
    'use strict';

    var LampaTV = global.LampaTV = global.LampaTV || {};

    function applyProxy(url) {
        var settings = LampaTV.Storage ? LampaTV.Storage.getSettings() : { corsProxy: '' };
        var proxy = settings.corsProxy;
        if (!proxy) return url;
        if (/[=?]$/.test(proxy)) {
            return proxy + encodeURIComponent(url);
        }
        if (proxy.charAt(proxy.length - 1) !== '/') {
            proxy += '/';
        }
        return proxy + url;
    }

    function NetworkClient() {
        this._requests = [];
    }

    NetworkClient.prototype.fetchText = function (url, onSuccess, onError, timeoutMs) {
        var self = this;
        var cleanUrl = LampaTV.Utils.trim(url);

        if (!LampaTV.Utils.isValidUrl(cleanUrl)) {
            if (onError) onError('Некоректна URL-адреса');
            return;
        }

        var targetUrl = applyProxy(cleanUrl);
        var timeout = timeoutMs || 20000;

        if (typeof Lampa !== 'undefined' && Lampa.Reguest) {
            var reg = new Lampa.Reguest();
            self._requests.push(reg);
            if (typeof reg.timeout === 'function') {
                reg.timeout(timeout);
            }
            var method = typeof reg.native === 'function' ? 'native' : 'silent';
            reg[method](targetUrl, function (data) {
                var text = typeof data === 'string' ? data : (data ? String(data) : '');
                if (onSuccess) onSuccess(text);
            }, function (a, b) {
                var reason = 'Не вдалося завантажити ресурс';
                if (a && a.status) {
                    reason = 'Помилка HTTP ' + a.status;
                } else if (typeof b === 'string' && b) {
                    reason = b;
                }
                if (onError) onError(reason);
            }, false, {
                dataType: 'text'
            });
            return;
        }

        // Fallback XHR (standard browser environments)
        try {
            var xhr = new XMLHttpRequest();
            xhr.open('GET', targetUrl, true);
            xhr.timeout = timeout;
            xhr.onload = function () {
                if (xhr.status >= 200 && xhr.status < 300) {
                    if (onSuccess) onSuccess(xhr.responseText || '');
                } else {
                    if (onError) onError('Помилка HTTP ' + xhr.status);
                }
            };
            xhr.onerror = function () {
                if (onError) onError('Мережева помилка або блокування CORS');
            };
            xhr.ontimeout = function () {
                if (onError) onError('Перевищено час очікування відповіді');
            };
            xhr.send();
        } catch (err) {
            if (onError) onError(err && err.message ? err.message : 'Помилка мережевого запиту');
        }
    };

    NetworkClient.prototype.pickLocalFile = function (accept, onSuccess, onError) {
        if (typeof document === 'undefined' || typeof FileReader === 'undefined') {
            if (onError) onError('Локальні файли не підтримуються цим пристроєм');
            return;
        }
        try {
            var input = document.createElement('input');
            input.type = 'file';
            input.accept = accept || '.m3u,.m3u8';
            input.style.position = 'fixed';
            input.style.left = '-9999px';
            input.onchange = function () {
                var file = input.files && input.files[0];
                if (input.parentNode) input.parentNode.removeChild(input);
                if (!file) {
                    if (onError) onError('Файл не обрано');
                    return;
                }
                var reader = new FileReader();
                reader.onload = function (ev) {
                    if (onSuccess) {
                        onSuccess({
                            name: file.name,
                            content: ev.target && ev.target.result ? String(ev.target.result) : ''
                        });
                    }
                };
                reader.onerror = function () {
                    if (onError) onError('Не вдалося прочитати локальний файл');
                };
                reader.readAsText(file);
            };
            document.body.appendChild(input);
            input.click();
        } catch (err) {
            if (onError) onError('Вибір локальних файлів недоступний на цьому ТВ');
        }
    };

    NetworkClient.prototype.clear = function () {
        for (var i = 0; i < this._requests.length; i++) {
            try {
                if (this._requests[i] && typeof this._requests[i].clear === 'function') {
                    this._requests[i].clear();
                }
            } catch (e) {}
        }
        this._requests = [];
    };

    LampaTV.NetworkClient = NetworkClient;
})(typeof window !== 'undefined' ? window : global);


// ===== MODULE: src/parsers/m3u-parser.js =====
(function (global) {
    'use strict';

    var LampaTV = global.LampaTV = global.LampaTV || {};

    function parseAttributes(line) {
        var attrs = {};
        var regex = /([a-zA-Z0-9_-]+)="([^"]*)"/g;
        var match;
        while ((match = regex.exec(line)) !== null) {
            attrs[match[1].toLowerCase()] = match[2];
        }
        return attrs;
    }

    function extractTitle(extinfLine) {
        // Title is after the last unquoted comma in #EXTINF line
        var inQuotes = false;
        var commaIdx = -1;
        for (var i = 0; i < extinfLine.length; i++) {
            var ch = extinfLine.charAt(i);
            if (ch === '"') {
                inQuotes = !inQuotes;
            } else if (ch === ',' && !inQuotes) {
                commaIdx = i;
            }
        }
        if (commaIdx === -1) return '';
        return LampaTV.Utils.trim(extinfLine.substring(commaIdx + 1));
    }

    function parseDuration(extinfLine) {
        var m = extinfLine.match(/^#EXTINF:\s*([+-]?\d+(?:\.\d+)?)/i);
        return m ? parseFloat(m[1]) : -1;
    }

    function parseM3U(content, options) {
        var opts = options || {};
        var playlistId = opts.playlistId || 'default';

        if (!content || typeof content !== 'string') {
            return {
                ok: false,
                error: 'Плейлист порожній або пошкоджений',
                items: [],
                epgUrl: ''
            };
        }

        // Strip UTF-8 BOM
        var text = content.replace(/^\uFEFF/, '');
        var lines = text.split(/\r?\n/);

        var hasHeader = false;
        var epgUrl = '';
        var items = [];
        var current = null;
        var nextGroup = '';
        var channelNumber = 0;

        for (var i = 0; i < lines.length; i++) {
            var line = LampaTV.Utils.trim(lines[i]);
            if (!line) continue;

            if (/^#EXTM3U/i.test(line)) {
                hasHeader = true;
                var headerAttrs = parseAttributes(line);
                if (headerAttrs['url-tvg']) epgUrl = headerAttrs['url-tvg'];
                else if (headerAttrs['x-tvg-url']) epgUrl = headerAttrs['x-tvg-url'];
                else if (headerAttrs['tvg-url']) epgUrl = headerAttrs['tvg-url'];
                continue;
            }

            if (/^#EXTINF:/i.test(line)) {
                var attrs = parseAttributes(line);
                var title = extractTitle(line) || attrs['tvg-name'] || 'Без назви';
                var duration = parseDuration(line);

                current = {
                    duration: duration,
                    tvgId: attrs['tvg-id'] || '',
                    tvgName: attrs['tvg-name'] || title,
                    tvgLogo: attrs['tvg-logo'] || attrs['logo'] || '',
                    groupTitle: attrs['group-title'] || nextGroup || '',
                    tvgChno: attrs['tvg-chno'] ? parseInt(attrs['tvg-chno'], 10) : 0,
                    tvgCountry: attrs['tvg-country'] || '',
                    tvgLanguage: attrs['tvg-language'] || '',
                    catchup: attrs['catchup'] || '',
                    catchupDays: parseInt(attrs['catchup-days'] || attrs['tvg-rec'] || '0', 10) || 0,
                    vodYear: attrs['vod-year'] || attrs['year'] || '',
                    vodRating: attrs['vod-rating'] || attrs['rating'] || '',
                    vodGenre: attrs['vod-genre'] || attrs['genre'] || '',
                    vodDesc: attrs['vod-desc'] || attrs['description'] || attrs['plot'] || '',
                    title: title,
                    headers: {}
                };
                nextGroup = '';
                continue;
            }

            if (/^#EXTGRP:/i.test(line)) {
                var grp = LampaTV.Utils.trim(line.substring(8));
                if (current && !current.groupTitle) {
                    current.groupTitle = grp;
                } else {
                    nextGroup = grp;
                }
                continue;
            }

            if (/^#EXTVLCOPT:/i.test(line)) {
                if (current) {
                    var optStr = line.substring(11);
                    if (/^http-user-agent=/i.test(optStr)) {
                        current.headers['User-Agent'] = optStr.substring(16);
                    } else if (/^http-referrer=/i.test(optStr)) {
                        current.headers['Referer'] = optStr.substring(14);
                    }
                }
                continue;
            }

            if (line.charAt(0) === '#') {
                continue;
            }

            // Stream URL line
            if (LampaTV.Utils.isValidUrl(line)) {
                channelNumber += 1;
                var meta = current || {
                    duration: -1,
                    tvgId: '',
                    tvgName: 'Канал ' + channelNumber,
                    tvgLogo: '',
                    groupTitle: nextGroup || '',
                    tvgChno: 0,
                    tvgCountry: '',
                    tvgLanguage: '',
                    catchup: '',
                    catchupDays: 0,
                    vodYear: '',
                    vodRating: '',
                    vodGenre: '',
                    vodDesc: '',
                    title: 'Канал ' + channelNumber,
                    headers: {}
                };

                var itemKey = playlistId + '::' + (meta.tvgId || LampaTV.Utils.normalizeKey(meta.title) || channelNumber) + '::' + channelNumber;
                items.push({
                    key: itemKey,
                    number: meta.tvgChno > 0 ? meta.tvgChno : channelNumber,
                    name: meta.title,
                    tvgId: meta.tvgId,
                    tvgName: meta.tvgName,
                    logo: meta.tvgLogo,
                    group: meta.groupTitle,
                    country: meta.tvgCountry,
                    language: meta.tvgLanguage,
                    catchup: meta.catchup,
                    catchupDays: meta.catchupDays,
                    duration: meta.duration,
                    vodYear: meta.vodYear,
                    vodRating: meta.vodRating,
                    vodGenre: meta.vodGenre,
                    vodDesc: meta.vodDesc,
                    headers: meta.headers,
                    url: line,
                    playlistId: playlistId,
                    addedAt: opts.addedAt || Date.now()
                });

                current = null;
                nextGroup = '';
            }
        }

        if (!items.length) {
            return {
                ok: false,
                error: hasHeader
                    ? 'Плейлист не містить жодного дійсного потоку'
                    : 'Пошкоджений або непідтримуваний формат M3U/M3U8',
                items: [],
                epgUrl: epgUrl
            };
        }

        return {
            ok: true,
            error: '',
            items: items,
            epgUrl: epgUrl
        };
    }

    LampaTV.M3UParser = {
        parse: parseM3U,
        parseAttributes: parseAttributes
    };
})(typeof window !== 'undefined' ? window : global);


// ===== MODULE: src/parsers/xmltv-parser.js =====
(function (global) {
    'use strict';

    var LampaTV = global.LampaTV = global.LampaTV || {};

    function parseXmltvDate(raw) {
        if (!raw) return null;
        var str = String(raw).replace(/^\s+|\s+$/g, '');
        var m = str.match(/^(\d{4})(\d{2})(\d{2})(\d{2})(\d{2})(\d{2})?\s*([+-]\d{4}|Z)?$/);
        if (!m) return null;

        var year = parseInt(m[1], 10);
        var month = parseInt(m[2], 10) - 1;
        var day = parseInt(m[3], 10);
        var hour = parseInt(m[4], 10);
        var min = parseInt(m[5], 10);
        var sec = m[6] ? parseInt(m[6], 10) : 0;
        var tz = m[7];

        if (!tz) {
            return new Date(year, month, day, hour, min, sec);
        }

        var utcMs = Date.UTC(year, month, day, hour, min, sec);
        if (tz !== 'Z') {
            var sign = tz.charAt(0) === '-' ? -1 : 1;
            var tzHours = parseInt(tz.substring(1, 3), 10);
            var tzMins = parseInt(tz.substring(3, 5), 10);
            var offsetMs = sign * ((tzHours * 60 + tzMins) * 60 * 1000);
            utcMs -= offsetMs;
        }
        return new Date(utcMs);
    }

    function decodeXmlEntities(str) {
        if (!str) return '';
        return String(str)
            .replace(/&lt;/g, '<')
            .replace(/&gt;/g, '>')
            .replace(/&quot;/g, '"')
            .replace(/&apos;/g, "'")
            .replace(/&amp;/g, '&');
    }

    function parseWithDOM(xmlString) {
        var parser = new DOMParser();
        var doc = parser.parseFromString(xmlString, 'text/xml');
        if (!doc || doc.getElementsByTagName('parsererror').length > 0) {
            return null;
        }

        var channelsById = {};
        var nameToId = {};
        var chNodes = doc.getElementsByTagName('channel');
        for (var i = 0; i < chNodes.length; i++) {
            var ch = chNodes[i];
            var cid = ch.getAttribute('id') || '';
            if (!cid) continue;
            var dnNode = ch.getElementsByTagName('display-name')[0];
            var dname = dnNode ? LampaTV.Utils.trim(dnNode.textContent) : '';
            channelsById[cid] = dname;
            if (dname) {
                nameToId[LampaTV.Utils.normalizeKey(dname)] = cid;
            }
        }

        var programmesByChannel = {};
        var pNodes = doc.getElementsByTagName('programme');
        for (var j = 0; j < pNodes.length; j++) {
            var p = pNodes[j];
            var channelId = p.getAttribute('channel') || '';
            if (!channelId) continue;

            var start = parseXmltvDate(p.getAttribute('start'));
            var stop = parseXmltvDate(p.getAttribute('stop'));
            if (!start || !stop) continue;

            var titleNode = p.getElementsByTagName('title')[0];
            var descNode = p.getElementsByTagName('desc')[0];
            var catNode = p.getElementsByTagName('category')[0];

            var prog = {
                channel: channelId,
                start: start.getTime(),
                stop: stop.getTime(),
                title: titleNode ? LampaTV.Utils.trim(titleNode.textContent) : 'Без назви',
                desc: descNode ? LampaTV.Utils.trim(descNode.textContent) : '',
                category: catNode ? LampaTV.Utils.trim(catNode.textContent) : ''
            };

            if (!programmesByChannel[channelId]) {
                programmesByChannel[channelId] = [];
            }
            programmesByChannel[channelId].push(prog);
        }

        return {
            channelsById: channelsById,
            nameToId: nameToId,
            programmesByChannel: programmesByChannel
        };
    }

    function parseWithRegex(xmlString) {
        var channelsById = {};
        var nameToId = {};
        var programmesByChannel = {};

        var chRegex = /<channel\b[^>]*\bid="([^"]+)"[^>]*>([\s\S]*?)<\/channel>/gi;
        var cm;
        while ((cm = chRegex.exec(xmlString)) !== null) {
            var cid = decodeXmlEntities(cm[1]);
            var body = cm[2];
            var dnMatch = body.match(/<display-name\b[^>]*>([\s\S]*?)<\/display-name>/i);
            var dname = dnMatch ? LampaTV.Utils.trim(decodeXmlEntities(dnMatch[1])) : '';
            channelsById[cid] = dname;
            if (dname) {
                nameToId[LampaTV.Utils.normalizeKey(dname)] = cid;
            }
        }

        var progRegex = /<programme\b([^>]*)>([\s\S]*?)<\/programme>/gi;
        var pm;
        while ((pm = progRegex.exec(xmlString)) !== null) {
            var attrStr = pm[1];
            var pBody = pm[2];

            var chM = attrStr.match(/\bchannel="([^"]+)"/i);
            var stM = attrStr.match(/\bstart="([^"]+)"/i);
            var spM = attrStr.match(/\bstop="([^"]+)"/i);
            if (!chM || !stM || !spM) continue;

            var channelId = decodeXmlEntities(chM[1]);
            var start = parseXmltvDate(stM[1]);
            var stop = parseXmltvDate(spM[1]);
            if (!start || !stop) continue;

            var tM = pBody.match(/<title\b[^>]*>([\s\S]*?)<\/title>/i);
            var dM = pBody.match(/<desc\b[^>]*>([\s\S]*?)<\/desc>/i);
            var cM = pBody.match(/<category\b[^>]*>([\s\S]*?)<\/category>/i);

            var prog = {
                channel: channelId,
                start: start.getTime(),
                stop: stop.getTime(),
                title: tM ? LampaTV.Utils.trim(decodeXmlEntities(tM[1])) : 'Без назви',
                desc: dM ? LampaTV.Utils.trim(decodeXmlEntities(dM[1])) : '',
                category: cM ? LampaTV.Utils.trim(decodeXmlEntities(cM[1])) : ''
            };

            if (!programmesByChannel[channelId]) {
                programmesByChannel[channelId] = [];
            }
            programmesByChannel[channelId].push(prog);
        }

        return {
            channelsById: channelsById,
            nameToId: nameToId,
            programmesByChannel: programmesByChannel
        };
    }

    function parseXMLTV(xmlString) {
        if (!xmlString || typeof xmlString !== 'string' || xmlString.indexOf('<tv') === -1) {
            return {
                ok: false,
                error: 'Некоректний формат XMLTV',
                channelsById: {},
                nameToId: {},
                programmesByChannel: {},
                programmeCount: 0
            };
        }

        var parsed = null;
        if (typeof DOMParser !== 'undefined') {
            try {
                parsed = parseWithDOM(xmlString);
            } catch (e) {
                parsed = null;
            }
        }
        if (!parsed) {
            parsed = parseWithRegex(xmlString);
        }

        var count = 0;
        var keys = Object.keys(parsed.programmesByChannel);
        for (var i = 0; i < keys.length; i++) {
            var arr = parsed.programmesByChannel[keys[i]];
            arr.sort(function (a, b) {
                return a.start - b.start;
            });
            count += arr.length;
        }

        return {
            ok: count > 0,
            error: count > 0 ? '' : 'У файлі XMLTV не знайдено телепередач',
            channelsById: parsed.channelsById,
            nameToId: parsed.nameToId,
            programmesByChannel: parsed.programmesByChannel,
            programmeCount: count
        };
    }

    LampaTV.XMLTVParser = {
        parse: parseXMLTV,
        parseDate: parseXmltvDate
    };
})(typeof window !== 'undefined' ? window : global);


// ===== MODULE: src/parsers/catalog-classifier.js =====
(function (global) {
    'use strict';

    var LampaTV = global.LampaTV = global.LampaTV || {};

    var TV_CATEGORIES = [
        { id: 'all', label: 'Усі канали' },
        { id: 'favorites', label: 'Обрані' },
        { id: 'ukrainian', label: 'Українські' },
        { id: 'national', label: 'Національні' },
        { id: 'regional', label: 'Регіональні' },
        { id: 'news', label: 'Новини' },
        { id: 'movies', label: 'Фільми' },
        { id: 'sport', label: 'Спорт' },
        { id: 'entertainment', label: 'Розважальні' },
        { id: 'kids', label: 'Дитячі' },
        { id: 'educational', label: 'Пізнавальні' },
        { id: 'music', label: 'Музичні' }
    ];

    var VOD_FILE_RE = /\.(mp4|mkv|avi|mov|wmv|flv|webm)(\?.*)?$/i;
    var VOD_GROUP_RE = /\b(vod|фільми\s*vod|кінозал|кінотеатр|movies|cinema|серіали|series|мультфільми\s*vod|cartoons\s*vod|прем['’`]?єри|новинки)\b/i;
    var SERIES_EPISODE_RE = /(?:^|[\s._\-\(])(?:S(\d{1,2})\s*E(\d{1,3})|(\d{1,2})x(\d{1,3})|(?:сезон|season)\s*(\d{1,2})\s*[,.\-\s]*(?:серія|серия|ep|episode)\s*(\d{1,3}))/i;
    var CARTOON_RE = /(мульт|анімац|анимац|cartoon|anime|disney|pixar|dreamworks|дитяч.*фільм)/i;
    var SERIES_GROUP_RE = /(серіал|сериал|series|tv\s*shows|сезон)/i;

    function detectVodEntry(item) {
        if (VOD_FILE_RE.test(item.url || '')) return true;
        if (item.duration && item.duration > 60) return true;
        if (item.vodYear || item.vodRating || item.vodDesc) return true;
        if (VOD_GROUP_RE.test(item.group || '')) return true;
        if (SERIES_EPISODE_RE.test(item.name || '')) return true;
        return false;
    }

    function extractYear(item) {
        if (item.vodYear) {
            var y = parseInt(item.vodYear, 10);
            if (y >= 1900 && y <= 2100) return y;
        }
        var m = (item.name || '').match(/[\(\[\s]((?:19|20)\d{2})[\)\]\s]?/);
        return m ? parseInt(m[1], 10) : 0;
    }

    function parseSeriesInfo(name) {
        var m = (name || '').match(SERIES_EPISODE_RE);
        if (!m) return null;
        var season = parseInt(m[1] || m[3] || m[5] || '1', 10);
        var episode = parseInt(m[2] || m[4] || m[6] || '1', 10);
        var baseTitle = LampaTV.Utils.trim((name || '').replace(SERIES_EPISODE_RE, ' ').replace(/[\(\[\-–—]+$/g, ''));
        return {
            seriesTitle: baseTitle || name,
            season: season,
            episode: episode
        };
    }

    function matchTvCategories(item) {
        var cats = ['all'];
        var text = ((item.group || '') + ' ' + (item.name || '') + ' ' + (item.country || '') + ' ' + (item.language || '')).toLowerCase();

        if (/(україн|украин|\bua\b|\bukr\b|1\+1|іств|ictv|стб|новий канал|інтер|тетра|тет|2\+2|суспільне|плюсплюс|піксель|мегого|уніан|прямий|еспресо|5 канал|24 канал)/i.test(text)) {
            cats.push('ukrainian');
        }
        if (/(національн|национальн|загальн|общенац|1\+1|ictv|стб|новий канал|інтер|суспільне|рада|2\+2|тет|нтн)/i.test(text)) {
            cats.push('national');
        }
        if (/(регіональн|региональн|обласн|місцев|київ|львів|одеса|харків|дніпро|закарпат|суспільне\s+\S+)/i.test(text)) {
            cats.push('regional');
        }
        if (/(новин|новост|news|24 канал|еспресо|прямий|5 канал|cnn|bbc|euronews|уніан|ми-україна)/i.test(text)) {
            cats.push('news');
        }
        if (/(фільм|фильм|кіно|кино|movie|cinema|hbo|tv1000|vip|action|комеді|драм|фантаст)/i.test(text)) {
            cats.push('movies');
        }
        if (/(спорт|sport|футбол|football|setanta|eurosport|xsport|ufc|nba|f1|бокс|теніс)/i.test(text)) {
            cats.push('sport');
        }
        if (/(розважальн|развлекат|entertainment|комед|гумор|шоу|тет|новий канал|стб|квартал|к1|к2|м1)/i.test(text)) {
            cats.push('entertainment');
        }
        if (/(дитяч|детск|kids|мульт|плюсплюс|піксель|nickelodeon|cartoon|disney|малятко|нікелодеон)/i.test(text)) {
            cats.push('kids');
        }
        if (/(пізнавальн|познават|документ|discovery|national geographic|nat geo|history|viasat|science|природ|тварин|мега)/i.test(text)) {
            cats.push('educational');
        }
        if (/(музичн|музык|music|mtv|m1|m2|м1|м2|vh1|mezzo|хіт|радіо|radio)/i.test(text)) {
            cats.push('music');
        }

        return cats;
    }

    function classifyCatalog(allItems) {
        var channels = [];
        var movies = [];
        var premieres = [];
        var seriesMap = {};
        var cartoons = [];

        var currentYear = new Date().getFullYear();

        for (var i = 0; i < allItems.length; i++) {
            var item = allItems[i];
            var isVod = detectVodEntry(item);

            if (!isVod) {
                item.kind = 'live';
                item.categories = matchTvCategories(item);
                channels.push(item);
                continue;
            }

            var year = extractYear(item);
            var genre = item.vodGenre || item.group || '';
            var isCartoon = CARTOON_RE.test((item.group || '') + ' ' + (item.name || '') + ' ' + genre);
            var epInfo = parseSeriesInfo(item.name);
            var isSeries = !!epInfo || SERIES_GROUP_RE.test(item.group || '');

            var vodObj = {
                key: item.key,
                title: item.name,
                poster: item.logo || '',
                description: item.vodDesc || '',
                year: year,
                genre: genre,
                rating: item.vodRating || '',
                url: item.url,
                group: item.group || '',
                playlistId: item.playlistId,
                addedAt: item.addedAt || 0,
                isCartoon: isCartoon,
                isSeries: isSeries
            };

            if (isCartoon) {
                vodObj.cartoonType = isSeries
                    ? 'Анімаційні серіали'
                    : (/(дитяч|kids|малюк)/i.test((item.group || '') + ' ' + genre) ? 'Дитячі мультфільми' : 'Повнометражна анімація');
                cartoons.push(vodObj);
            }

            if (isSeries) {
                var sTitle = epInfo ? epInfo.seriesTitle : vodObj.title;
                var sKey = LampaTV.Utils.normalizeKey(sTitle) || vodObj.key;
                if (!seriesMap[sKey]) {
                    seriesMap[sKey] = {
                        key: 'series_' + sKey,
                        title: sTitle,
                        poster: vodObj.poster,
                        description: vodObj.description,
                        year: vodObj.year,
                        genre: vodObj.genre,
                        rating: vodObj.rating,
                        isCartoon: isCartoon,
                        seasons: {}
                    };
                }
                var sNum = epInfo ? epInfo.season : 1;
                var eNum = epInfo ? epInfo.episode : (Object.keys(seriesMap[sKey].seasons).length + 1);
                if (!seriesMap[sKey].seasons[sNum]) {
                    seriesMap[sKey].seasons[sNum] = [];
                }
                seriesMap[sKey].seasons[sNum].push({
                    season: sNum,
                    episode: eNum,
                    title: vodObj.title,
                    url: vodObj.url,
                    poster: vodObj.poster
                });
            } else if (!isCartoon) {
                movies.push(vodObj);
            }

            // Premieres: recent release year (current or previous year) OR explicitly marked as premiere/new in playlist
            // Note: addedAt is strictly tracked as playlist addition time, NOT cinema premiere date!
            if (!isSeries && ((year && year >= currentYear - 1) || /(прем['’`]?єр|новинк|new|fresh)/i.test(item.group || ''))) {
                premieres.push(vodObj);
            }
        }

        // Convert seriesMap to sorted array
        var series = [];
        var sKeys = Object.keys(seriesMap);
        for (var j = 0; j < sKeys.length; j++) {
            var sObj = seriesMap[sKeys[j]];
            var seasonNums = Object.keys(sObj.seasons).map(function (n) { return parseInt(n, 10); }).sort(function (a, b) { return a - b; });
            var seasonList = [];
            for (var k = 0; k < seasonNums.length; k++) {
                var num = seasonNums[k];
                var eps = sObj.seasons[num].sort(function (a, b) { return a.episode - b.episode; });
                seasonList.push({ season: num, episodes: eps });
            }
            sObj.seasonList = seasonList;
            series.push(sObj);
        }

        // If no items explicitly matched recent release year, show newest added movies in Premieres clearly labeled as recently added
        if (!premieres.length && movies.length) {
            premieres = movies.slice().sort(function (a, b) {
                if (b.year !== a.year) return b.year - a.year;
                return (b.addedAt || 0) - (a.addedAt || 0);
            }).slice(0, 30);
        }

        return {
            channels: channels,
            movies: movies,
            premieres: premieres,
            series: series,
            cartoons: cartoons
        };
    }

    function buildTvCategories(channels, favorites) {
        var favSet = {};
        for (var f = 0; f < favorites.length; f++) favSet[favorites[f]] = true;

        var counts = {};
        var customGroups = {};

        for (var i = 0; i < channels.length; i++) {
            var ch = channels[i];
            if (favSet[ch.key]) {
                counts.favorites = (counts.favorites || 0) + 1;
            }
            var cats = ch.categories || ['all'];
            for (var c = 0; c < cats.length; c++) {
                counts[cats[c]] = (counts[cats[c]] || 0) + 1;
            }
            if (ch.group) {
                var gKey = 'group:' + ch.group;
                customGroups[gKey] = (customGroups[gKey] || 0) + 1;
            }
        }

        var result = [];
        for (var t = 0; t < TV_CATEGORIES.length; t++) {
            var cat = TV_CATEGORIES[t];
            var cnt = counts[cat.id] || 0;
            if (cat.id === 'all' || cnt > 0) {
                result.push({ id: cat.id, label: cat.label, count: cnt });
            }
        }

        var gKeys = Object.keys(customGroups);
        for (var g = 0; g < gKeys.length; g++) {
            var rawName = gKeys[g].substring(6);
            // Avoid duplicating exact built-in label
            var dup = false;
            for (var r = 0; r < result.length; r++) {
                if (result[r].label.toLowerCase() === rawName.toLowerCase()) {
                    dup = true;
                    break;
                }
            }
            if (!dup) {
                result.push({ id: gKeys[g], label: rawName, count: customGroups[gKeys[g]] });
            }
        }

        return result;
    }

    LampaTV.CatalogClassifier = {
        TV_CATEGORIES: TV_CATEGORIES,
        classify: classifyCatalog,
        buildTvCategories: buildTvCategories,
        detectVodEntry: detectVodEntry,
        parseSeriesInfo: parseSeriesInfo
    };
})(typeof window !== 'undefined' ? window : global);


// ===== MODULE: src/services/playlist-service.js =====
(function (global) {
    'use strict';

    var LampaTV = global.LampaTV = global.LampaTV || {};

    function PlaylistService() {
        this._net = new LampaTV.NetworkClient();
        this._itemsByPlaylist = {};
        this._catalogCache = null;
    }

    PlaylistService.prototype.getPlaylists = function () {
        return LampaTV.Storage.getPlaylists();
    };

    PlaylistService.prototype.getActivePlaylistId = function () {
        return LampaTV.Storage.getActivePlaylistId();
    };

    PlaylistService.prototype.setActivePlaylist = function (id) {
        LampaTV.Storage.setActivePlaylistId(id || 'all');
        this._catalogCache = null;
        LampaTV.events.emit('catalog:changed', { activePlaylistId: id || 'all' });
    };

    PlaylistService.prototype._storeParsed = function (playlist, parsed) {
        this._itemsByPlaylist[playlist.id] = parsed.items || [];
        var classified = LampaTV.CatalogClassifier.classify(parsed.items || []);
        playlist.channelCount = classified.channels.length;
        playlist.vodCount = classified.movies.length + classified.series.length + classified.cartoons.length;
        playlist.updatedAt = Date.now();
        playlist.status = 'ok';
        playlist.error = '';
        if (parsed.epgUrl) {
            playlist.epgUrl = parsed.epgUrl;
            if (!LampaTV.Storage.getEpgUrl()) {
                LampaTV.Storage.setEpgUrl(parsed.epgUrl);
                if (LampaTV.epgService) {
                    LampaTV.epgService.load(parsed.epgUrl);
                }
            }
        }
        this._catalogCache = null;
    };

    PlaylistService.prototype.addUrlPlaylist = function (name, url, cb) {
        var self = this;
        var cleanUrl = LampaTV.Utils.trim(url);
        var cleanName = LampaTV.Utils.trim(name) || 'IPTV Плейлист';

        if (!LampaTV.Utils.isValidUrl(cleanUrl)) {
            if (cb) cb(false, 'Введіть коректне посилання (http:// або https://)');
            return;
        }

        var playlists = this.getPlaylists();
        var pl = {
            id: LampaTV.Utils.generateId('pl'),
            name: cleanName,
            type: 'url',
            url: cleanUrl,
            rawContent: '',
            channelCount: 0,
            vodCount: 0,
            updatedAt: 0,
            status: 'loading',
            error: '',
            epgUrl: ''
        };

        playlists.push(pl);
        LampaTV.Storage.savePlaylists(playlists);
        LampaTV.events.emit('playlists:updated', { playlists: playlists });

        this.refreshPlaylist(pl.id, function (ok, msg) {
            if (cb) cb(ok, msg, pl);
        });
    };

    PlaylistService.prototype.addFilePlaylist = function (name, rawContent, cb) {
        var cleanName = LampaTV.Utils.trim(name) || 'Локальний плейлист';
        var playlists = this.getPlaylists();
        var pl = {
            id: LampaTV.Utils.generateId('pl'),
            name: cleanName,
            type: 'file',
            url: 'Локальний файл',
            rawContent: rawContent || '',
            channelCount: 0,
            vodCount: 0,
            updatedAt: 0,
            status: 'loading',
            error: '',
            epgUrl: ''
        };

        var parsed = LampaTV.M3UParser.parse(rawContent, { playlistId: pl.id, addedAt: Date.now() });
        if (!parsed.ok) {
            if (cb) cb(false, parsed.error);
            return;
        }

        this._storeParsed(pl, parsed);
        playlists.push(pl);
        LampaTV.Storage.savePlaylists(playlists);
        LampaTV.events.emit('playlists:updated', { playlists: playlists });
        LampaTV.events.emit('catalog:changed', {});
        if (cb) cb(true, 'Завантажено каналів: ' + pl.channelCount + (pl.vodCount ? ', VOD: ' + pl.vodCount : ''), pl);
    };

    PlaylistService.prototype.refreshPlaylist = function (id, cb) {
        var self = this;
        var playlists = this.getPlaylists();
        var target = null;
        for (var i = 0; i < playlists.length; i++) {
            if (playlists[i].id === id) {
                target = playlists[i];
                break;
            }
        }
        if (!target) {
            if (cb) cb(false, 'Плейлист не знайдено');
            return;
        }

        if (target.type === 'file') {
            var parsedFile = LampaTV.M3UParser.parse(target.rawContent, { playlistId: target.id, addedAt: target.updatedAt || Date.now() });
            if (parsedFile.ok) {
                self._storeParsed(target, parsedFile);
                LampaTV.Storage.savePlaylists(playlists);
                LampaTV.events.emit('playlists:updated', { playlists: playlists });
                LampaTV.events.emit('catalog:changed', {});
                if (cb) cb(true, 'Локальний плейлист оновлено');
            } else {
                target.status = 'error';
                target.error = parsedFile.error;
                LampaTV.Storage.savePlaylists(playlists);
                LampaTV.events.emit('playlists:updated', { playlists: playlists });
                if (cb) cb(false, parsedFile.error);
            }
            return;
        }

        target.status = 'loading';
        target.error = '';
        LampaTV.Storage.savePlaylists(playlists);
        LampaTV.events.emit('playlists:updated', { playlists: playlists });

        this._net.fetchText(target.url, function (text) {
            var parsed = LampaTV.M3UParser.parse(text, { playlistId: target.id, addedAt: Date.now() });
            var freshList = self.getPlaylists();
            var item = null;
            for (var j = 0; j < freshList.length; j++) {
                if (freshList[j].id === id) {
                    item = freshList[j];
                    break;
                }
            }
            if (!item) return;

            if (!parsed.ok) {
                item.status = 'error';
                item.error = parsed.error;
                LampaTV.Storage.savePlaylists(freshList);
                LampaTV.events.emit('playlists:updated', { playlists: freshList });
                if (cb) cb(false, parsed.error);
                return;
            }

            self._storeParsed(item, parsed);
            LampaTV.Storage.savePlaylists(freshList);
            LampaTV.events.emit('playlists:updated', { playlists: freshList });
            LampaTV.events.emit('catalog:changed', {});
            if (cb) cb(true, 'Оновлено: ' + item.channelCount + ' каналів' + (item.vodCount ? ', ' + item.vodCount + ' VOD' : ''));
        }, function (errMsg) {
            var freshList = self.getPlaylists();
            for (var k = 0; k < freshList.length; k++) {
                if (freshList[k].id === id) {
                    freshList[k].status = 'error';
                    freshList[k].error = errMsg || 'URL недоступний';
                    break;
                }
            }
            LampaTV.Storage.savePlaylists(freshList);
            LampaTV.events.emit('playlists:updated', { playlists: freshList });
            if (cb) cb(false, errMsg || 'URL недоступний');
        });
    };

    PlaylistService.prototype.refreshAll = function (cb) {
        var playlists = this.getPlaylists();
        if (!playlists.length) {
            if (cb) cb(0, 0);
            return;
        }
        var done = 0;
        var okCount = 0;
        for (var i = 0; i < playlists.length; i++) {
            this.refreshPlaylist(playlists[i].id, function (ok) {
                done += 1;
                if (ok) okCount += 1;
                if (done >= playlists.length && cb) {
                    cb(okCount, playlists.length);
                }
            });
        }
    };

    PlaylistService.prototype.removePlaylist = function (id) {
        var playlists = this.getPlaylists();
        var next = [];
        for (var i = 0; i < playlists.length; i++) {
            if (playlists[i].id !== id) next.push(playlists[i]);
        }
        delete this._itemsByPlaylist[id];
        this._catalogCache = null;
        LampaTV.Storage.savePlaylists(next);
        if (this.getActivePlaylistId() === id) {
            LampaTV.Storage.setActivePlaylistId('all');
        }
        LampaTV.events.emit('playlists:updated', { playlists: next });
        LampaTV.events.emit('catalog:changed', {});
    };

    PlaylistService.prototype.init = function () {
        var playlists = this.getPlaylists();
        var settings = LampaTV.Storage.getSettings();
        var maxAgeMs = (settings.autoUpdateHours > 0) ? settings.autoUpdateHours * 3600 * 1000 : 0;
        var now = Date.now();

        for (var i = 0; i < playlists.length; i++) {
            var pl = playlists[i];
            if (pl.type === 'file' && pl.rawContent) {
                var parsed = LampaTV.M3UParser.parse(pl.rawContent, { playlistId: pl.id, addedAt: pl.updatedAt || now });
                if (parsed.ok) {
                    this._itemsByPlaylist[pl.id] = parsed.items;
                }
            } else if (pl.type === 'url') {
                var notLoaded = !this._itemsByPlaylist[pl.id];
                var stale = maxAgeMs > 0 && (!pl.updatedAt || (now - pl.updatedAt) > maxAgeMs);
                if (notLoaded || stale) {
                    this.refreshPlaylist(pl.id);
                }
            }
        }
        this._catalogCache = null;
    };

    PlaylistService.prototype.getCatalog = function () {
        if (this._catalogCache) return this._catalogCache;

        var activeId = this.getActivePlaylistId();
        var playlists = this.getPlaylists();
        var combined = [];

        for (var i = 0; i < playlists.length; i++) {
            var pl = playlists[i];
            if (activeId !== 'all' && pl.id !== activeId) continue;
            var items = this._itemsByPlaylist[pl.id] || [];
            for (var j = 0; j < items.length; j++) {
                combined.push(items[j]);
            }
        }

        // Re-index display channel numbers sequentially when viewing combined playlists
        var classified = LampaTV.CatalogClassifier.classify(combined);
        for (var c = 0; c < classified.channels.length; c++) {
            classified.channels[c].displayNumber = c + 1;
        }

        this._catalogCache = classified;
        return classified;
    };

    PlaylistService.prototype.destroy = function () {
        this._net.clear();
    };

    LampaTV.PlaylistService = PlaylistService;
    LampaTV.playlistService = new PlaylistService();
})(typeof window !== 'undefined' ? window : global);


// ===== MODULE: src/services/epg-service.js =====
(function (global) {
    'use strict';

    var LampaTV = global.LampaTV = global.LampaTV || {};

    function EpgService() {
        this._net = new LampaTV.NetworkClient();
        this._data = null;
        this._status = 'idle'; // idle | loading | ready | error
        this._error = '';
    }

    EpgService.prototype.getStatus = function () {
        return {
            status: this._status,
            error: this._error,
            url: LampaTV.Storage.getEpgUrl(),
            programmeCount: this._data ? this._data.programmeCount : 0
        };
    };

    EpgService.prototype.load = function (customUrl, cb) {
        var self = this;
        var url = LampaTV.Utils.trim(customUrl || LampaTV.Storage.getEpgUrl());

        if (!url) {
            this._status = 'idle';
            this._error = '';
            this._data = null;
            if (cb) cb(false, 'URL телепрограми не вказано');
            return;
        }

        if (!LampaTV.Utils.isValidUrl(url)) {
            this._status = 'error';
            this._error = 'Некоректна URL-адреса EPG';
            if (cb) cb(false, this._error);
            return;
        }

        this._status = 'loading';
        this._error = '';
        LampaTV.events.emit('epg:updated', this.getStatus());

        this._net.fetchText(url, function (xmlText) {
            var parsed = LampaTV.XMLTVParser.parse(xmlText);
            if (!parsed.ok) {
                self._status = 'error';
                self._error = parsed.error;
                self._data = null;
                LampaTV.events.emit('epg:updated', self.getStatus());
                if (cb) cb(false, parsed.error);
                return;
            }
            self._data = parsed;
            self._status = 'ready';
            self._error = '';
            LampaTV.Storage.set(LampaTV.Storage.KEYS.EPG_UPDATED, Date.now());
            LampaTV.events.emit('epg:updated', self.getStatus());
            if (cb) cb(true, 'Завантажено передач: ' + parsed.programmeCount);
        }, function (errMsg) {
            self._status = 'error';
            self._error = errMsg || 'Не вдалося завантажити EPG';
            LampaTV.events.emit('epg:updated', self.getStatus());
            if (cb) cb(false, self._error);
        }, 30000);
    };

    EpgService.prototype.setXmlData = function (parsed) {
        this._data = parsed;
        this._status = parsed && parsed.ok ? 'ready' : 'error';
        this._error = parsed && parsed.error ? parsed.error : '';
    };

    EpgService.prototype._resolveChannelId = function (channel) {
        if (!this._data || !channel) return '';
        var progs = this._data.programmesByChannel;
        if (channel.tvgId && progs[channel.tvgId]) {
            return channel.tvgId;
        }
        var normTvg = LampaTV.Utils.normalizeKey(channel.tvgName);
        if (normTvg && this._data.nameToId[normTvg] && progs[this._data.nameToId[normTvg]]) {
            return this._data.nameToId[normTvg];
        }
        var normName = LampaTV.Utils.normalizeKey(channel.name);
        if (normName && this._data.nameToId[normName] && progs[this._data.nameToId[normName]]) {
            return this._data.nameToId[normName];
        }
        return '';
    };

    EpgService.prototype.getChannelProgram = function (channel, nowMs) {
        var now = nowMs || Date.now();
        var empty = {
            hasEpg: false,
            current: null,
            next: null,
            upcoming: [],
            progress: 0
        };

        var cid = this._resolveChannelId(channel);
        if (!cid) return empty;

        var list = this._data.programmesByChannel[cid] || [];
        if (!list.length) return empty;

        var current = null;
        var next = null;
        var upcoming = [];
        var horizon = now + 6 * 3600 * 1000;

        for (var i = 0; i < list.length; i++) {
            var p = list[i];
            if (!current && p.start <= now && p.stop > now) {
                current = p;
            } else if (p.start >= now) {
                if (!next) {
                    next = p;
                }
                if (p.start <= horizon && upcoming.length < 5) {
                    upcoming.push(p);
                }
            }
        }

        var progress = 0;
        if (current && current.stop > current.start) {
            progress = Math.max(0, Math.min(100, Math.round(((now - current.start) / (current.stop - current.start)) * 100)));
        }

        return {
            hasEpg: !!(current || next),
            current: current,
            next: next,
            upcoming: upcoming,
            progress: progress
        };
    };

    EpgService.prototype.destroy = function () {
        this._net.clear();
    };

    LampaTV.EpgService = EpgService;
    LampaTV.epgService = new EpgService();
})(typeof window !== 'undefined' ? window : global);


// ===== MODULE: src/services/player-service.js =====
(function (global) {
    'use strict';

    var LampaTV = global.LampaTV = global.LampaTV || {};

    function PlayerService() {
        this._videoEl = null;
        this._hls = null;
        this._currentUrl = '';
        this._currentChannel = null;
        this._retryCount = 0;
        this._maxRetries = 2;
        this._retryTimer = null;
        this._startTimer = null;
        this._statusCallback = null;
        this._playerDestroyHandler = null;
        this._isFullscreenActive = false;
    }

    PlayerService.prototype.attachPreview = function (videoEl, onStatus) {
        this.stopPreview();
        this._videoEl = videoEl || null;
        this._statusCallback = typeof onStatus === 'function' ? onStatus : null;
    };

    PlayerService.prototype._notifyStatus = function (state, text) {
        if (this._statusCallback) {
            this._statusCallback({ state: state, text: text || '' });
        }
    };

    PlayerService.prototype.stopPreview = function () {
        if (this._startTimer) {
            clearTimeout(this._startTimer);
            this._startTimer = null;
        }
        if (this._retryTimer) {
            clearTimeout(this._retryTimer);
            this._retryTimer = null;
        }
        this._retryCount = 0;

        if (this._hls) {
            try {
                this._hls.destroy();
            } catch (e) {}
            this._hls = null;
        }

        if (this._videoEl) {
            try {
                this._videoEl.onplaying = null;
                this._videoEl.onerror = null;
                this._videoEl.onwaiting = null;
                this._videoEl.pause();
                this._videoEl.removeAttribute('src');
                this._videoEl.load();
            } catch (e2) {}
        }

        this._currentUrl = '';
    };

    PlayerService.prototype._applyQualityPref = function (hls) {
        if (!hls || !hls.levels || hls.levels.length < 2) return;
        var pref = LampaTV.Storage.getSettings().qualityPref;
        if (pref === 'auto') {
            hls.currentLevel = -1;
            return;
        }
        var maxIdx = hls.levels.length - 1;
        if (pref === 'high') {
            hls.currentLevel = maxIdx;
        } else if (pref === 'low') {
            hls.currentLevel = 0;
        } else if (pref === 'medium') {
            hls.currentLevel = Math.floor(maxIdx / 2);
        }
    };

    PlayerService.prototype.startPreview = function (channel, immediate) {
        var self = this;
        var settings = LampaTV.Storage.getSettings();

        this.stopPreview();
        this._currentChannel = channel || null;

        if (!channel || !channel.url) {
            this._notifyStatus('idle', 'Оберіть телеканал для перегляду');
            return;
        }

        if (!settings.previewEnabled) {
            this._notifyStatus('disabled', 'Передперегляд вимкнено в налаштуваннях. Натисніть OK для перегляду на весь екран.');
            return;
        }

        if (!this._videoEl) return;

        var delay = immediate ? 50 : Math.max(100, settings.previewDelay || 600);
        this._notifyStatus('loading', 'Завантаження каналу «' + channel.name + '»…');

        this._startTimer = setTimeout(function () {
            self._startTimer = null;
            self._beginStream(channel);
        }, delay);
    };

    PlayerService.prototype._beginStream = function (channel) {
        var self = this;
        if (!this._videoEl || !channel || !channel.url) return;

        var settings = LampaTV.Storage.getSettings();
        var video = this._videoEl;
        video.muted = !!settings.previewMuted;
        this._currentUrl = channel.url;

        var isHlsStream = /\.m3u8(\?|$)/i.test(channel.url) || /hls|m3u8/i.test(channel.url);
        var HlsCtor = typeof global.Hls !== 'undefined' ? global.Hls : null;

        video.onplaying = function () {
            self._retryCount = 0;
            self._notifyStatus('playing', 'НАЖИВО');
        };

        video.onwaiting = function () {
            self._notifyStatus('buffering', 'Буферизація…');
        };

        video.onerror = function () {
            self._handlePreviewError(channel, 'Помилка відтворення потоку');
        };

        if (isHlsStream && HlsCtor && HlsCtor.isSupported()) {
            try {
                var hls = new HlsCtor({
                    enableWorker: true,
                    lowLatencyMode: false,
                    maxBufferLength: 12,
                    maxMaxBufferLength: 24
                });
                this._hls = hls;

                hls.on(HlsCtor.Events.MANIFEST_PARSED, function () {
                    self._applyQualityPref(hls);
                    var p = video.play();
                    if (p && typeof p.catch === 'function') {
                        p.catch(function () {});
                    }
                });

                hls.on(HlsCtor.Events.ERROR, function (ev, data) {
                    if (data && data.fatal) {
                        if (data.type === HlsCtor.ErrorTypes.NETWORK_ERROR) {
                            self._handlePreviewError(channel, 'Мережевий збій потоку');
                        } else if (data.type === HlsCtor.ErrorTypes.MEDIA_ERROR) {
                            try {
                                hls.recoverMediaError();
                            } catch (e) {
                                self._handlePreviewError(channel, 'Помилка декодування відео');
                            }
                        } else {
                            self._handlePreviewError(channel, 'Канал тимчасово недоступний');
                        }
                    }
                });

                hls.loadSource(channel.url);
                hls.attachMedia(video);
                return;
            } catch (e) {
                // Fall through to native HTML5 video
            }
        }

        // Native playback (Safari, WebOS, Tizen, Android WebView, MP4/TS)
        try {
            video.src = channel.url;
            video.load();
            var playPromise = video.play();
            if (playPromise && typeof playPromise.catch === 'function') {
                playPromise.catch(function () {
                    self._notifyStatus('ready', 'Натисніть «Дивитись на весь екран»');
                });
            }
        } catch (err) {
            this._handlePreviewError(channel, 'Потік не підтримується у вікні передперегляду');
        }
    };

    PlayerService.prototype._handlePreviewError = function (channel, reason) {
        var self = this;
        if (this._currentUrl !== channel.url) return;

        if (this._retryCount < this._maxRetries) {
            this._retryCount += 1;
            var attempt = this._retryCount;
            this._notifyStatus('reconnecting', 'Повторне підключення (' + attempt + '/' + this._maxRetries + ')…');

            if (this._hls) {
                try { this._hls.destroy(); } catch (e) {}
                this._hls = null;
            }
            this._retryTimer = setTimeout(function () {
                self._retryTimer = null;
                if (self._currentChannel && self._currentChannel.url === channel.url) {
                    self._beginStream(channel);
                }
            }, 1500 * attempt);
            return;
        }

        this._notifyStatus('error', reason + '. Спробуйте відкрити канал у повноекранному плеєрі Lampa.');
    };

    PlayerService.prototype.playFullscreen = function (item, list, onReturn) {
        var self = this;
        if (!item || !item.url) {
            if (typeof Lampa !== 'undefined' && Lampa.Noty) {
                Lampa.Noty.show('Недійсне посилання на відеопотік');
            }
            return;
        }

        // Always stop preview stream so only one video stream runs at a time
        this.stopPreview();

        if (item.kind === 'live') {
            LampaTV.Storage.setLastChannel(item);
        }

        var playlist = [];
        var sourceList = Array.isArray(list) && list.length ? list : [item];
        for (var i = 0; i < sourceList.length; i++) {
            var entry = sourceList[i];
            if (!entry || !entry.url) continue;
            playlist.push({
                title: entry.name || entry.title || 'LAMPA TV',
                url: entry.url,
                iptv: entry.kind === 'live',
                tv: entry.kind === 'live'
            });
        }

        var playPayload = {
            title: item.name || item.title || 'LAMPA TV',
            url: item.url,
            iptv: item.kind === 'live',
            tv: item.kind === 'live'
        };

        if (typeof Lampa !== 'undefined' && Lampa.Player && typeof Lampa.Player.play === 'function') {
            this._isFullscreenActive = true;

            if (Lampa.Player.listener && typeof Lampa.Player.listener.follow === 'function') {
                this._unbindPlayerListener();
                this._playerDestroyHandler = function () {
                    self._isFullscreenActive = false;
                    self._unbindPlayerListener();
                    if (typeof onReturn === 'function') {
                        setTimeout(onReturn, 120);
                    }
                };
                Lampa.Player.listener.follow('destroy', this._playerDestroyHandler);
            }

            Lampa.Player.play(playPayload);
            if (typeof Lampa.Player.playlist === 'function' && playlist.length) {
                Lampa.Player.playlist(playlist);
            }
        } else {
            if (typeof Lampa !== 'undefined' && Lampa.Noty) {
                Lampa.Noty.show('Вбудований плеєр Lampa недоступний');
            }
        }
    };

    PlayerService.prototype._unbindPlayerListener = function () {
        if (this._playerDestroyHandler && typeof Lampa !== 'undefined' && Lampa.Player && Lampa.Player.listener && typeof Lampa.Player.listener.remove === 'function') {
            try {
                Lampa.Player.listener.remove('destroy', this._playerDestroyHandler);
            } catch (e) {}
        }
        this._playerDestroyHandler = null;
    };

    PlayerService.prototype.destroy = function () {
        this.stopPreview();
        this._unbindPlayerListener();
        this._videoEl = null;
        this._statusCallback = null;
    };

    LampaTV.PlayerService = PlayerService;
    LampaTV.playerService = new PlayerService();
})(typeof window !== 'undefined' ? window : global);


// ===== MODULE: src/ui/templates.js =====
(function (global) {
    'use strict';

    var LampaTV = global.LampaTV = global.LampaTV || {};

    var registry = {};

    LampaTV.Templates = {
        register: function (name, html) {
            registry[name] = html;
        },

        get: function (name) {
            return registry[name] || '';
        },

        has: function (name) {
            return !!registry[name];
        },

        render: function (name) {
            var html = registry[name] || '';
            if (typeof global.$ === 'function') {
                return global.$(html);
            }
            var wrap = document.createElement('div');
            wrap.innerHTML = html;
            return wrap.firstElementChild;
        }
    };
})(typeof window !== 'undefined' ? window : global);


// ===== MODULE: src/ui/navigation.js =====
(function (global) {
    'use strict';

    var LampaTV = global.LampaTV = global.LampaTV || {};

    function NavigationManager(rootEl, callbacks) {
        this._root = rootEl;
        this._callbacks = callbacks || {};
        this._current = null;
        this._boundClick = null;
        this._boundMouseOver = null;
        this._bindPointerEvents();
    }

    NavigationManager.prototype._bindPointerEvents = function () {
        var self = this;
        if (!this._root || !this._root.addEventListener) return;

        this._boundClick = function (ev) {
            var target = self._findFocusable(ev.target);
            if (!target) return;
            self.focus(target, true);
            self.activate();
        };

        this._boundMouseOver = function (ev) {
            var target = self._findFocusable(ev.target);
            if (target && target !== self._current) {
                self.focus(target, true);
            }
        };

        this._root.addEventListener('click', this._boundClick, false);
        this._root.addEventListener('mouseover', this._boundMouseOver, false);
    };

    NavigationManager.prototype._findFocusable = function (node) {
        var el = node;
        while (el && el !== this._root) {
            if (el.classList && el.classList.contains('ltv-focusable')) {
                return el;
            }
            el = el.parentNode;
        }
        return null;
    };

    NavigationManager.prototype.getFocusables = function () {
        if (!this._root || !this._root.querySelectorAll) return [];
        var list = this._root.querySelectorAll('.ltv-focusable');
        var visible = [];
        for (var i = 0; i < list.length; i++) {
            var el = list[i];
            if (el.offsetWidth > 0 || el.offsetHeight > 0 || (el.getClientRects && el.getClientRects().length > 0)) {
                visible.push(el);
            }
        }
        return visible;
    };

    NavigationManager.prototype.focus = function (el, silentScroll) {
        if (!el) return;
        if (this._current && this._current !== el && this._current.classList) {
            this._current.classList.remove('ltv-focus');
        }
        this._current = el;
        if (el.classList) {
            el.classList.add('ltv-focus');
        }
        if (!silentScroll && typeof el.scrollIntoView === 'function') {
            try {
                el.scrollIntoView({ block: 'nearest', inline: 'nearest', behavior: 'smooth' });
            } catch (e) {
                try { el.scrollIntoView(false); } catch (e2) {}
            }
        }
        if (this._callbacks.onFocus) {
            this._callbacks.onFocus(el);
        }
    };

    NavigationManager.prototype.getCurrent = function () {
        if (this._current && this._root && this._root.contains(this._current)) {
            return this._current;
        }
        return null;
    };

    NavigationManager.prototype.focusFirst = function (selector) {
        var el = selector && this._root ? this._root.querySelector(selector) : null;
        if (!el) {
            var all = this.getFocusables();
            el = all.length ? all[0] : null;
        }
        if (el) this.focus(el);
        return el;
    };

    NavigationManager.prototype.move = function (direction) {
        var items = this.getFocusables();
        if (!items.length) return false;

        var current = this.getCurrent();
        if (!current) {
            this.focus(items[0]);
            return true;
        }

        var rect = current.getBoundingClientRect();
        var cx = rect.left + rect.width / 2;
        var cy = rect.top + rect.height / 2;

        var best = null;
        var bestScore = Infinity;

        for (var i = 0; i < items.length; i++) {
            var cand = items[i];
            if (cand === current) continue;

            var r = cand.getBoundingClientRect();
            var x = r.left + r.width / 2;
            var y = r.top + r.height / 2;
            var dx = x - cx;
            var dy = y - cy;

            var valid = false;
            var primary = 0;
            var secondary = 0;

            if (direction === 'up' && dy < -4) {
                valid = true;
                primary = -dy;
                secondary = Math.abs(dx);
            } else if (direction === 'down' && dy > 4) {
                valid = true;
                primary = dy;
                secondary = Math.abs(dx);
            } else if (direction === 'left' && dx < -4) {
                valid = true;
                primary = -dx;
                secondary = Math.abs(dy);
            } else if (direction === 'right' && dx > 4) {
                valid = true;
                primary = dx;
                secondary = Math.abs(dy);
            }

            if (!valid) continue;

            // Favor aligned elements in the same column/row
            var score = primary + secondary * 2.4;
            if (score < bestScore) {
                bestScore = score;
                best = cand;
            }
        }

        if (best) {
            this.focus(best);
            return true;
        }

        if (direction === 'left' && this._callbacks.onLeftEdge) {
            this._callbacks.onLeftEdge();
            return true;
        }

        return false;
    };

    NavigationManager.prototype.activate = function () {
        var current = this.getCurrent();
        if (!current) return;
        if (this._callbacks.onEnter) {
            this._callbacks.onEnter(current);
        }
    };

    NavigationManager.prototype.destroy = function () {
        if (this._root && this._root.removeEventListener) {
            if (this._boundClick) this._root.removeEventListener('click', this._boundClick, false);
            if (this._boundMouseOver) this._root.removeEventListener('mouseover', this._boundMouseOver, false);
        }
        this._current = null;
        this._root = null;
    };

    LampaTV.NavigationManager = NavigationManager;
})(typeof window !== 'undefined' ? window : global);


// ===== MODULE: src/ui/tv-view.js =====
(function (global) {
    'use strict';

    var LampaTV = global.LampaTV = global.LampaTV || {};

    function TvView(app) {
        this._app = app;
        this._root = null;
        this._category = 'all';
        this._searchQuery = '';
        this._selectedChannel = null;
        this._filteredChannels = [];
        this._epgTimer = null;
    }

    TvView.prototype.setSearch = function (query) {
        this._searchQuery = LampaTV.Utils.trim(query || '').toLowerCase();
        this._renderChannels();
    };

    TvView.prototype.mount = function (container) {
        var self = this;
        this.unmount();

        var playlists = LampaTV.playlistService.getPlaylists();
        if (!playlists.length) {
            container.innerHTML =
                '<div class="ltv-empty ltv-section-enter">' +
                    '<div class="ltv-empty__title">Ласкаво просимо до LAMPA TV</div>' +
                    '<div class="ltv-empty__text">Підключіть ваш IPTV-плейлист у форматі M3U або M3U8, щоб переглядати українські та світові телеканали, телепрограму EPG та доступний VOD-каталог.</div>' +
                    '<div class="ltv-btn-primary ltv-focusable" data-action="go-playlists">Підключити плейлист</div>' +
                '</div>';
            return;
        }

        container.innerHTML = LampaTV.Templates.get('tv');
        this._root = container.firstElementChild;

        var videoEl = this._root.querySelector('.ltv-preview-video');
        LampaTV.playerService.attachPreview(videoEl, function (info) {
            self._updatePreviewStatus(info);
        });

        this._renderCategories();
        this._renderChannels(true);

        this._epgTimer = setInterval(function () {
            if (self._selectedChannel) {
                self._renderEpg(self._selectedChannel);
            }
        }, 30000);
    };

    TvView.prototype._getActivePlaylistLabel = function () {
        var activeId = LampaTV.playlistService.getActivePlaylistId();
        if (activeId === 'all') return 'Усі плейлисти';
        var list = LampaTV.playlistService.getPlaylists();
        for (var i = 0; i < list.length; i++) {
            if (list[i].id === activeId) return list[i].name;
        }
        return 'Усі плейлисти';
    };

    TvView.prototype._renderCategories = function () {
        if (!this._root) return;
        var catsEl = this._root.querySelector('[data-ltv-cats]');
        if (!catsEl) return;

        var catalog = LampaTV.playlistService.getCatalog();
        var favs = LampaTV.Storage.getFavorites();
        var cats = LampaTV.CatalogClassifier.buildTvCategories(catalog.channels, favs);

        var html = '';
        for (var i = 0; i < cats.length; i++) {
            var c = cats[i];
            var activeCls = (c.id === this._category) ? ' is-active' : '';
            html += '<div class="ltv-cat-pill ltv-focusable' + activeCls + '" data-action="select-tv-cat" data-cat="' + LampaTV.Utils.escapeHtml(c.id) + '">' +
                LampaTV.Utils.escapeHtml(c.label) +
                '<span class="ltv-cat-pill__count">' + c.count + '</span>' +
            '</div>';
        }
        catsEl.innerHTML = html;
    };

    TvView.prototype._filterChannels = function () {
        var catalog = LampaTV.playlistService.getCatalog();
        var channels = catalog.channels || [];
        var favs = LampaTV.Storage.getFavorites();
        var favMap = {};
        for (var f = 0; f < favs.length; f++) favMap[favs[f]] = true;

        var result = [];
        for (var i = 0; i < channels.length; i++) {
            var ch = channels[i];

            if (this._category === 'favorites') {
                if (!favMap[ch.key]) continue;
            } else if (this._category.indexOf('group:') === 0) {
                if (ch.group !== this._category.substring(6)) continue;
            } else if (this._category !== 'all') {
                if (!ch.categories || ch.categories.indexOf(this._category) === -1) continue;
            }

            if (this._searchQuery) {
                var hay = ((ch.name || '') + ' ' + (ch.group || '')).toLowerCase();
                if (hay.indexOf(this._searchQuery) === -1) continue;
            }

            result.push(ch);
        }
        return result;
    };

    TvView.prototype._renderChannels = function (autoSelectLast) {
        if (!this._root) return;
        var listEl = this._root.querySelector('[data-ltv-channels]');
        var plEl = this._root.querySelector('[data-ltv-active-playlist]');
        var cntEl = this._root.querySelector('[data-ltv-channel-counter]');
        if (!listEl) return;

        var channels = this._filterChannels();
        this._filteredChannels = channels;

        if (plEl) {
            var label = this._getActivePlaylistLabel();
            if (this._searchQuery) label += ' • Пошук: «' + this._searchQuery + '»';
            plEl.textContent = label;
        }
        if (cntEl) {
            cntEl.textContent = channels.length + ' каналів';
        }

        if (!channels.length) {
            listEl.innerHTML =
                '<div class="ltv-empty" style="padding:1.6em;">' +
                    '<div class="ltv-empty__title">Каналів не знайдено</div>' +
                    '<div class="ltv-empty__text">Оберіть іншу категорію, змініть пошуковий запит або оновіть плейлист.</div>' +
                '</div>';
            LampaTV.playerService.stopPreview();
            return;
        }

        var favs = LampaTV.Storage.getFavorites();
        var favMap = {};
        for (var f = 0; f < favs.length; f++) favMap[favs[f]] = true;

        var html = '';
        for (var i = 0; i < channels.length; i++) {
            var ch = channels[i];
            var isSel = this._selectedChannel && this._selectedChannel.key === ch.key;
            var isFav = !!favMap[ch.key];
            var epg = LampaTV.epgService.getChannelProgram(ch);
            var epgLine = epg.current
                ? (LampaTV.Utils.formatTime(epg.current.start) + ' ' + epg.current.title)
                : (ch.group || 'Прямий ефір');

            var logoHtml = ch.logo
                ? '<img src="' + LampaTV.Utils.escapeHtml(ch.logo) + '" alt="" onerror="this.style.display=\'none\';this.nextElementSibling.style.display=\'block\';">' +
                  '<span class="ltv-channel__logo-fallback" style="display:none;">' + LampaTV.Utils.escapeHtml(LampaTV.Utils.initials(ch.name)) + '</span>'
                : '<span class="ltv-channel__logo-fallback">' + LampaTV.Utils.escapeHtml(LampaTV.Utils.initials(ch.name)) + '</span>';

            html += '<div class="ltv-channel ltv-focusable' + (isSel ? ' is-selected is-playing' : '') + '" data-action="channel-item" data-index="' + i + '">' +
                '<div class="ltv-channel__num">' + (ch.displayNumber || ch.number || (i + 1)) + '</div>' +
                '<div class="ltv-channel__logo">' + logoHtml + '</div>' +
                '<div class="ltv-channel__info">' +
                    '<div class="ltv-channel__name">' + LampaTV.Utils.escapeHtml(ch.name) + '</div>' +
                    '<div class="ltv-channel__epg">' + LampaTV.Utils.escapeHtml(epgLine) + '</div>' +
                '</div>' +
                '<div class="ltv-channel__badges">' +
                    '<div class="ltv-playing-eq"><span></span><span></span><span></span></div>' +
                    '<div class="ltv-fav-btn' + (isFav ? ' is-fav' : '') + '" data-fav-toggle="' + i + '" title="Обране">' + (isFav ? '★' : '☆') + '</div>' +
                '</div>' +
            '</div>';
        }

        listEl.innerHTML = html;

        if (autoSelectLast) {
            var last = LampaTV.Storage.getLastChannel();
            var chosen = channels[0];
            if (last) {
                for (var k = 0; k < channels.length; k++) {
                    if (channels[k].key === last.key || channels[k].url === last.url) {
                        chosen = channels[k];
                        break;
                    }
                }
            }
            this.selectChannel(chosen, true);
        }
    };

    TvView.prototype.selectChannel = function (channel, startImmediate) {
        if (!channel || !this._root) return;
        var changed = !this._selectedChannel || this._selectedChannel.key !== channel.key;
        this._selectedChannel = channel;

        var rows = this._root.querySelectorAll('.ltv-channel');
        for (var i = 0; i < rows.length; i++) {
            var idx = parseInt(rows[i].getAttribute('data-index'), 10);
            var ch = this._filteredChannels[idx];
            var match = ch && ch.key === channel.key;
            rows[i].classList.toggle('is-selected', !!match);
            rows[i].classList.toggle('is-playing', !!match);
        }

        this._renderEpg(channel);
        if (changed || startImmediate) {
            LampaTV.playerService.startPreview(channel, !!startImmediate);
        }
    };

    TvView.prototype._renderEpg = function (channel) {
        if (!this._root || !channel) return;

        var chTitle = this._root.querySelector('[data-ltv-epg-channel]');
        var nowTitle = this._root.querySelector('[data-ltv-epg-now-title]');
        var nowTime = this._root.querySelector('[data-ltv-epg-now-time]');
        var nowDesc = this._root.querySelector('[data-ltv-epg-now-desc]');
        var progressEl = this._root.querySelector('[data-ltv-epg-progress]');
        var nextTitle = this._root.querySelector('[data-ltv-epg-next-title]');
        var schedEl = this._root.querySelector('[data-ltv-epg-schedule]');
        var favBtn = this._root.querySelector('[data-action="toggle-fav"]');

        if (chTitle) chTitle.textContent = (channel.displayNumber || channel.number || '') + '. ' + channel.name;
        if (favBtn) {
            var isFav = LampaTV.Storage.isFavorite(channel.key);
            favBtn.textContent = isFav ? '★ В обраному' : '☆ В обране';
        }

        var epg = LampaTV.epgService.getChannelProgram(channel);

        if (!epg.hasEpg) {
            if (nowTitle) nowTitle.textContent = 'Телепрограма для каналу відсутня';
            if (nowTime) nowTime.textContent = 'Наживо';
            if (nowDesc) nowDesc.textContent = 'Підключіть XMLTV EPG у розділі «ПЛЕЙЛИСТИ», щоб бачити розклад передач.';
            if (progressEl) progressEl.style.width = '0%';
            if (nextTitle) nextTitle.textContent = 'Немає даних';
            if (schedEl) schedEl.innerHTML = '';
            return;
        }

        if (epg.current) {
            if (nowTitle) nowTitle.textContent = epg.current.title;
            if (nowTime) nowTime.textContent = LampaTV.Utils.formatTime(epg.current.start) + ' – ' + LampaTV.Utils.formatTime(epg.current.stop);
            if (nowDesc) nowDesc.textContent = epg.current.desc || '';
            if (progressEl) progressEl.style.width = epg.progress + '%';
        } else {
            if (nowTitle) nowTitle.textContent = 'Прямий ефір';
            if (nowTime) nowTime.textContent = '--:--';
            if (nowDesc) nowDesc.textContent = '';
            if (progressEl) progressEl.style.width = '0%';
        }

        if (nextTitle) {
            nextTitle.textContent = epg.next
                ? (LampaTV.Utils.formatTime(epg.next.start) + ' — ' + epg.next.title)
                : 'Розклад на найближчі години відсутній';
        }

        if (schedEl) {
            var sHtml = '';
            for (var i = 0; i < epg.upcoming.length; i++) {
                var p = epg.upcoming[i];
                sHtml += '<div class="ltv-epg-slot">' +
                    '<span class="ltv-epg-slot__time">' + LampaTV.Utils.formatTime(p.start) + ' – ' + LampaTV.Utils.formatTime(p.stop) + '</span>' +
                    '<span>' + LampaTV.Utils.escapeHtml(p.title) + '</span>' +
                '</div>';
            }
            schedEl.innerHTML = sHtml;
        }
    };

    TvView.prototype._updatePreviewStatus = function (info) {
        if (!this._root) return;
        var badge = this._root.querySelector('[data-ltv-stream-status]');
        var overlay = this._root.querySelector('[data-ltv-preview-overlay]');
        var spinner = this._root.querySelector('[data-ltv-preview-spinner]');
        var msg = this._root.querySelector('[data-ltv-preview-msg]');

        if (badge) {
            var map = {
                idle: 'Очікування',
                loading: 'Завантаження…',
                buffering: 'Буферизація…',
                reconnecting: 'Перепідключення…',
                playing: 'В ефірі',
                disabled: 'Прев’ю вимк.',
                ready: 'Готово',
                error: 'Помилка потоку'
            };
            badge.textContent = map[info.state] || info.state;
        }

        if (overlay) {
            var hide = info.state === 'playing';
            overlay.classList.toggle('is-hidden', hide);
        }
        if (spinner) {
            var showSpin = (info.state === 'loading' || info.state === 'buffering' || info.state === 'reconnecting');
            spinner.style.display = showSpin ? 'block' : 'none';
        }
        if (msg && info.text) {
            msg.textContent = info.text;
        }
    };

    TvView.prototype.onFocusElement = function (el) {
        if (!el) return;
        var action = el.getAttribute('data-action');
        if (action === 'channel-item') {
            var idx = parseInt(el.getAttribute('data-index'), 10);
            var ch = this._filteredChannels[idx];
            if (ch) this.selectChannel(ch, false);
        }
    };

    TvView.prototype.onAction = function (el) {
        var self = this;
        var action = el.getAttribute('data-action');

        if (action === 'go-playlists') {
            this._app.switchSection('playlists');
            return true;
        }

        if (action === 'select-tv-cat') {
            this._category = el.getAttribute('data-cat') || 'all';
            this._renderCategories();
            this._renderChannels(false);
            return true;
        }

        if (action === 'channel-item') {
            var idx = parseInt(el.getAttribute('data-index'), 10);
            var ch = this._filteredChannels[idx];
            if (!ch) return true;
            if (this._selectedChannel && this._selectedChannel.key === ch.key) {
                this.openFullscreen(ch);
            } else {
                this.selectChannel(ch, true);
            }
            return true;
        }

        if (action === 'fullscreen') {
            if (this._selectedChannel) {
                this.openFullscreen(this._selectedChannel);
            }
            return true;
        }

        if (action === 'toggle-fav') {
            if (this._selectedChannel) {
                var added = LampaTV.Storage.toggleFavorite(this._selectedChannel.key);
                if (typeof Lampa !== 'undefined' && Lampa.Noty) {
                    Lampa.Noty.show(added ? 'Додано в обрані канали' : 'Видалено з обраних');
                }
                this._renderCategories();
                this._renderChannels(false);
                this._renderEpg(this._selectedChannel);
            }
            return true;
        }

        return false;
    };

    TvView.prototype.openFullscreen = function (channel) {
        var self = this;
        LampaTV.playerService.playFullscreen(channel, this._filteredChannels, function () {
            if (self._app && typeof self._app.restoreFocus === 'function') {
                self._app.restoreFocus();
            }
            if (self._selectedChannel) {
                LampaTV.playerService.startPreview(self._selectedChannel, false);
            }
        });
    };

    TvView.prototype.unmount = function () {
        if (this._epgTimer) {
            clearInterval(this._epgTimer);
            this._epgTimer = null;
        }
        LampaTV.playerService.stopPreview();
        this._root = null;
    };

    LampaTV.TvView = TvView;
})(typeof window !== 'undefined' ? window : global);


// ===== MODULE: src/ui/vod-view.js =====
(function (global) {
    'use strict';

    var LampaTV = global.LampaTV = global.LampaTV || {};

    var SECTION_LABELS = {
        movies: { title: 'КІНО', empty: 'У підключених плейлистах не знайдено VOD-фільмів. Додайте IPTV-плейлист із фільмами у розділі «ПЛЕЙЛИСТИ».' },
        premieres: { title: 'ПРЕМ’ЄРИ', empty: 'Нових фільмів у підключених джерелах поки немає. Додайте або оновіть VOD-плейлисти.' },
        series: { title: 'СЕРІАЛИ', empty: 'У підключених плейлистах не знайдено серіалів із сезонами та епізодами.' },
        cartoons: { title: 'МУЛЬТФІЛЬМИ', empty: 'У підключених плейлистах не знайдено мультфільмів чи анімаційних серіалів.' }
    };

    function VodView(app) {
        this._app = app;
        this._section = 'movies';
        this._root = null;
        this._category = 'all';
        this._searchQuery = '';
        this._items = [];
    }

    VodView.prototype.setSearch = function (query) {
        this._searchQuery = LampaTV.Utils.trim(query || '').toLowerCase();
        this._renderGrid();
    };

    VodView.prototype.mount = function (container, sectionId) {
        this._section = sectionId || 'movies';
        this._category = 'all';
        this._root = null;

        container.innerHTML = LampaTV.Templates.get('vod');
        this._root = container.firstElementChild;

        this._renderCategories();
        this._renderGrid();
    };

    VodView.prototype._getSourceItems = function () {
        var catalog = LampaTV.playlistService.getCatalog();
        if (this._section === 'movies') return catalog.movies || [];
        if (this._section === 'premieres') return catalog.premieres || [];
        if (this._section === 'series') return catalog.series || [];
        if (this._section === 'cartoons') return catalog.cartoons || [];
        return [];
    };

    VodView.prototype._buildCategories = function (items) {
        var counts = {};
        for (var i = 0; i < items.length; i++) {
            var it = items[i];
            var catName = this._section === 'cartoons'
                ? (it.cartoonType || 'Мультфільми')
                : (it.genre || it.group || 'Інше');
            counts[catName] = (counts[catName] || 0) + 1;
        }

        var result = [{ id: 'all', label: 'Усі', count: items.length }];
        var keys = Object.keys(counts);
        for (var j = 0; j < keys.length; j++) {
            result.push({ id: keys[j], label: keys[j], count: counts[keys[j]] });
        }
        return result;
    };

    VodView.prototype._renderCategories = function () {
        if (!this._root) return;
        var catsEl = this._root.querySelector('[data-ltv-vod-cats]');
        if (!catsEl) return;

        var items = this._getSourceItems();
        var cats = this._buildCategories(items);

        var html = '';
        for (var i = 0; i < cats.length; i++) {
            var c = cats[i];
            var active = c.id === this._category ? ' is-active' : '';
            html += '<div class="ltv-cat-pill ltv-focusable' + active + '" data-action="select-vod-cat" data-cat="' + LampaTV.Utils.escapeHtml(c.id) + '">' +
                LampaTV.Utils.escapeHtml(c.label) +
                '<span class="ltv-cat-pill__count">' + c.count + '</span>' +
            '</div>';
        }
        catsEl.innerHTML = html;
    };

    VodView.prototype._renderGrid = function () {
        if (!this._root) return;
        var gridEl = this._root.querySelector('[data-ltv-vod-grid]');
        var cntEl = this._root.querySelector('[data-ltv-vod-counter]');
        if (!gridEl) return;

        var raw = this._getSourceItems();
        var filtered = [];
        for (var i = 0; i < raw.length; i++) {
            var it = raw[i];
            var catName = this._section === 'cartoons'
                ? (it.cartoonType || 'Мультфільми')
                : (it.genre || it.group || 'Інше');

            if (this._category !== 'all' && catName !== this._category) continue;
            if (this._searchQuery) {
                var hay = ((it.title || '') + ' ' + (it.genre || '') + ' ' + (it.description || '')).toLowerCase();
                if (hay.indexOf(this._searchQuery) === -1) continue;
            }
            filtered.push(it);
        }

        this._items = filtered;
        if (cntEl) cntEl.textContent = filtered.length + ' позицій';

        if (!filtered.length) {
            var meta = SECTION_LABELS[this._section] || SECTION_LABELS.movies;
            gridEl.innerHTML =
                '<div class="ltv-empty" style="grid-column:1 / -1;">' +
                    '<div class="ltv-empty__title">' + meta.title + ': джерела порожні</div>' +
                    '<div class="ltv-empty__text">' + meta.empty + '</div>' +
                    '<div class="ltv-btn-primary ltv-focusable" data-action="go-playlists">Керувати плейлистами</div>' +
                '</div>';
            return;
        }

        var html = '';
        for (var j = 0; j < filtered.length; j++) {
            var item = filtered[j];
            var badge = '';
            if (this._section === 'series' && item.seasonList) {
                badge = item.seasonList.length + ' сез.';
            } else if (item.year) {
                badge = String(item.year);
            } else if (this._section === 'premieres' && item.addedAt) {
                badge = 'Нове у плейлисті';
            }

            var metaLine = '';
            if (this._section === 'premieres') {
                metaLine = item.year
                    ? ('Рік виходу: ' + item.year)
                    : ('Додано: ' + LampaTV.Utils.formatDateTime(item.addedAt).split(' ')[0]);
            } else if (this._section === 'cartoons') {
                metaLine = item.cartoonType || 'Анімація';
            } else {
                metaLine = item.genre || item.group || 'VOD';
            }

            var posterHtml = item.poster
                ? '<img src="' + LampaTV.Utils.escapeHtml(item.poster) + '" alt="" onerror="this.style.display=\'none\';this.nextElementSibling.style.display=\'block\';">' +
                  '<div class="ltv-card__poster-fallback" style="display:none;">' + LampaTV.Utils.escapeHtml(item.title) + '</div>'
                : '<div class="ltv-card__poster-fallback">' + LampaTV.Utils.escapeHtml(item.title) + '</div>';

            html += '<div class="ltv-card ltv-card-enter ltv-focusable" data-action="vod-item" data-index="' + j + '">' +
                '<div class="ltv-card__poster">' +
                    posterHtml +
                    (badge ? '<span class="ltv-card__badge">' + LampaTV.Utils.escapeHtml(badge) + '</span>' : '') +
                    (item.rating ? '<span class="ltv-card__rating">★ ' + LampaTV.Utils.escapeHtml(item.rating) + '</span>' : '') +
                '</div>' +
                '<div class="ltv-card__body">' +
                    '<div class="ltv-card__title">' + LampaTV.Utils.escapeHtml(item.title) + '</div>' +
                    '<div class="ltv-card__meta">' + LampaTV.Utils.escapeHtml(metaLine) + '</div>' +
                '</div>' +
            '</div>';
        }

        gridEl.innerHTML = html;
    };

    VodView.prototype._openSeriesPicker = function (series) {
        var self = this;
        var seasons = series.seasonList || [];
        if (!seasons.length) return;

        if (seasons.length === 1) {
            this._openEpisodesPicker(series, seasons[0]);
            return;
        }

        if (typeof Lampa !== 'undefined' && Lampa.Select && Lampa.Select.show) {
            var items = [];
            for (var i = 0; i < seasons.length; i++) {
                items.push({
                    title: 'Сезон ' + seasons[i].season,
                    subtitle: seasons[i].episodes.length + ' серій',
                    seasonObj: seasons[i]
                });
            }
            Lampa.Select.show({
                title: series.title,
                items: items,
                onSelect: function (chosen) {
                    self._openEpisodesPicker(series, chosen.seasonObj);
                },
                onBack: function () {
                    self._app.restoreFocus();
                }
            });
        } else {
            this._openEpisodesPicker(series, seasons[0]);
        }
    };

    VodView.prototype._openEpisodesPicker = function (series, seasonObj) {
        var self = this;
        var episodes = seasonObj.episodes || [];
        if (!episodes.length) return;

        if (typeof Lampa !== 'undefined' && Lampa.Select && Lampa.Select.show) {
            var items = [];
            for (var i = 0; i < episodes.length; i++) {
                items.push({
                    title: 'Серія ' + episodes[i].episode + ' — ' + episodes[i].title,
                    episodeObj: episodes[i]
                });
            }
            Lampa.Select.show({
                title: series.title + ' • Сезон ' + seasonObj.season,
                items: items,
                onSelect: function (chosen) {
                    LampaTV.playerService.playFullscreen(chosen.episodeObj, episodes, function () {
                        self._app.restoreFocus();
                    });
                },
                onBack: function () {
                    self._app.restoreFocus();
                }
            });
        } else {
            LampaTV.playerService.playFullscreen(episodes[0], episodes, function () {
                self._app.restoreFocus();
            });
        }
    };

    VodView.prototype._openMovieModal = function (item) {
        var self = this;
        var details = [];
        if (item.year) details.push('Рік виходу: ' + item.year);
        if (item.genre) details.push('Жанр: ' + item.genre);
        if (item.rating) details.push('Рейтинг: ★ ' + item.rating);
        if (this._section === 'premieres' && item.addedAt) {
            details.push('Додано до плейлиста: ' + LampaTV.Utils.formatDateTime(item.addedAt));
        }

        if (typeof Lampa !== 'undefined' && Lampa.Select && Lampa.Select.show) {
            var actions = [
                {
                    title: '▶ Дивитись у плеєрі Lampa',
                    subtitle: details.join(' • ') || 'VOD-потік із підключеного плейлиста',
                    play: true
                }
            ];
            if (item.description) {
                actions.push({
                    title: 'Опис',
                    subtitle: item.description,
                    info: true
                });
            }
            Lampa.Select.show({
                title: item.title,
                items: actions,
                onSelect: function (chosen) {
                    if (chosen.play) {
                        LampaTV.playerService.playFullscreen(item, [item], function () {
                            self._app.restoreFocus();
                        });
                    } else {
                        self._app.restoreFocus();
                    }
                },
                onBack: function () {
                    self._app.restoreFocus();
                }
            });
        } else {
            LampaTV.playerService.playFullscreen(item, [item], function () {
                self._app.restoreFocus();
            });
        }
    };

    VodView.prototype.onAction = function (el) {
        var action = el.getAttribute('data-action');

        if (action === 'go-playlists') {
            this._app.switchSection('playlists');
            return true;
        }

        if (action === 'select-vod-cat') {
            this._category = el.getAttribute('data-cat') || 'all';
            this._renderCategories();
            this._renderGrid();
            return true;
        }

        if (action === 'vod-item') {
            var idx = parseInt(el.getAttribute('data-index'), 10);
            var item = this._items[idx];
            if (!item) return true;
            if (this._section === 'series' && item.seasonList) {
                this._openSeriesPicker(item);
            } else {
                this._openMovieModal(item);
            }
            return true;
        }

        return false;
    };

    VodView.prototype.unmount = function () {
        this._root = null;
    };

    LampaTV.VodView = VodView;
})(typeof window !== 'undefined' ? window : global);


// ===== MODULE: src/ui/playlists-view.js =====
(function (global) {
    'use strict';

    var LampaTV = global.LampaTV = global.LampaTV || {};

    function PlaylistsView(app) {
        this._app = app;
        this._root = null;
        this._net = new LampaTV.NetworkClient();
    }

    PlaylistsView.prototype.mount = function (container) {
        container.innerHTML = LampaTV.Templates.get('playlists');
        this._root = container.firstElementChild;
        this.refreshView();
    };

    PlaylistsView.prototype.refreshView = function () {
        if (!this._root) return;

        var epgUrlEl = this._root.querySelector('[data-ltv-epg-url]');
        var epgStatus = LampaTV.epgService.getStatus();
        if (epgUrlEl) {
            if (!epgStatus.url) {
                epgUrlEl.textContent = 'Джерело EPG не підключено';
            } else if (epgStatus.status === 'loading') {
                epgUrlEl.textContent = 'Завантаження EPG: ' + epgStatus.url;
            } else if (epgStatus.status === 'error') {
                epgUrlEl.textContent = 'Помилка EPG (' + epgStatus.error + '): ' + epgStatus.url;
            } else if (epgStatus.status === 'ready') {
                epgUrlEl.textContent = 'Активно (' + epgStatus.programmeCount + ' передач): ' + epgStatus.url;
            } else {
                epgUrlEl.textContent = epgStatus.url;
            }
        }

        var gridEl = this._root.querySelector('[data-ltv-playlists-grid]');
        if (!gridEl) return;

        var playlists = LampaTV.playlistService.getPlaylists();
        var activeId = LampaTV.playlistService.getActivePlaylistId();

        if (!playlists.length) {
            gridEl.innerHTML =
                '<div class="ltv-empty" style="grid-column:1 / -1;">' +
                    '<div class="ltv-empty__title">Немає підключених плейлистів</div>' +
                    '<div class="ltv-empty__text">Натисніть «+ Додати плейлист (URL)» або завантажте локальний файл .m3u / .m3u8, щоб розпочати перегляд LAMPA TV.</div>' +
                '</div>';
            return;
        }

        var html = '';

        // Card for "All playlists" mode when 2+ playlists exist
        if (playlists.length > 1) {
            var allActive = activeId === 'all';
            html += '<div class="ltv-pl-card' + (allActive ? ' is-active' : '') + '">' +
                '<div class="ltv-pl-card__head">' +
                    '<div class="ltv-pl-card__name">Усі підключені плейлисти</div>' +
                    '<span class="ltv-pl-card__status is-ok">' + (allActive ? 'Активний режим' : 'Об’єднаний перегляд') + '</span>' +
                '</div>' +
                '<div class="ltv-pl-card__stats">' +
                    '<div>Джерел: <strong>' + playlists.length + '</strong></div>' +
                    '<div>Режим: <strong>Мульти-плейлист</strong></div>' +
                '</div>' +
                '<div class="ltv-pl-card__btns">' +
                    '<div class="ltv-btn-secondary ltv-focusable" data-action="activate-playlist" data-id="all">' + (allActive ? '✓ Обрано' : 'Дивитись усі разом') + '</div>' +
                '</div>' +
            '</div>';
        }

        for (var i = 0; i < playlists.length; i++) {
            var pl = playlists[i];
            var isAct = activeId === pl.id;
            var stCls = pl.status === 'ok' ? 'is-ok' : (pl.status === 'loading' ? 'is-loading' : 'is-err');
            var stLabel = pl.status === 'ok'
                ? 'Підключено'
                : (pl.status === 'loading' ? 'Оновлення…' : (pl.error || 'Помилка'));

            html += '<div class="ltv-pl-card' + (isAct ? ' is-active' : '') + '">' +
                '<div class="ltv-pl-card__head">' +
                    '<div class="ltv-pl-card__name">' + LampaTV.Utils.escapeHtml(pl.name) + '</div>' +
                    '<span class="ltv-pl-card__status ' + stCls + '">' + LampaTV.Utils.escapeHtml(stLabel) + '</span>' +
                '</div>' +
                '<div class="ltv-pl-card__stats">' +
                    '<div>Тип: <strong>' + (pl.type === 'file' ? 'Локальний M3U' : 'Віддалений URL') + '</strong></div>' +
                    '<div>Каналів: <strong>' + (pl.channelCount || 0) + '</strong></div>' +
                    '<div>Фільми / VOD: <strong>' + (pl.vodCount || 0) + '</strong></div>' +
                    '<div>Оновлено: <strong>' + LampaTV.Utils.escapeHtml(LampaTV.Utils.formatDateTime(pl.updatedAt)) + '</strong></div>' +
                '</div>' +
                '<div class="ltv-pl-card__url">' + LampaTV.Utils.escapeHtml(pl.url || '') + '</div>' +
                '<div class="ltv-pl-card__btns">' +
                    '<div class="ltv-btn-secondary ltv-focusable" data-action="activate-playlist" data-id="' + LampaTV.Utils.escapeHtml(pl.id) + '">' + (isAct ? '✓ Активний' : 'Обрати') + '</div>' +
                    '<div class="ltv-btn-secondary ltv-focusable" data-action="refresh-playlist" data-id="' + LampaTV.Utils.escapeHtml(pl.id) + '">Оновити</div>' +
                    '<div class="ltv-btn-secondary ltv-btn-danger ltv-focusable" data-action="delete-playlist" data-id="' + LampaTV.Utils.escapeHtml(pl.id) + '">Видалити</div>' +
                '</div>' +
            '</div>';
        }

        gridEl.innerHTML = html;
    };

    PlaylistsView.prototype._promptText = function (title, initialValue, onDone) {
        var self = this;
        if (typeof Lampa !== 'undefined' && Lampa.Input && typeof Lampa.Input.edit === 'function') {
            Lampa.Input.edit({
                title: title,
                value: initialValue || '',
                free: true,
                nosave: true
            }, function (val) {
                self._app.restoreFocus();
                if (onDone) onDone(LampaTV.Utils.trim(val));
            });
            return;
        }
        var res = typeof global.prompt === 'function' ? global.prompt(title, initialValue || '') : '';
        if (onDone) onDone(LampaTV.Utils.trim(res || ''));
    };

    PlaylistsView.prototype._notify = function (text) {
        if (typeof Lampa !== 'undefined' && Lampa.Noty && Lampa.Noty.show) {
            Lampa.Noty.show(text);
        }
    };

    PlaylistsView.prototype.onAction = function (el) {
        var self = this;
        var action = el.getAttribute('data-action');
        var id = el.getAttribute('data-id');

        if (action === 'add-playlist-url') {
            this._promptText('Введіть URL плейлиста (.m3u / .m3u8)', '', function (url) {
                if (!url) return;
                if (!LampaTV.Utils.isValidUrl(url)) {
                    self._notify('Некоректне посилання на плейлист');
                    return;
                }
                self._promptText('Введіть назву плейлиста', 'Мій IPTV плейлист', function (name) {
                    self._notify('Завантаження плейлиста…');
                    LampaTV.playlistService.addUrlPlaylist(name || 'IPTV плейлист', url, function (ok, msg) {
                        self._notify((ok ? '✓ ' : '✗ ') + msg);
                        self.refreshView();
                    });
                });
            });
            return true;
        }

        if (action === 'add-playlist-file') {
            this._net.pickLocalFile('.m3u,.m3u8', function (file) {
                LampaTV.playlistService.addFilePlaylist(file.name, file.content, function (ok, msg) {
                    self._notify((ok ? '✓ ' : '✗ ') + msg);
                    self.refreshView();
                });
            }, function (errMsg) {
                self._notify(errMsg);
            });
            return true;
        }

        if (action === 'refresh-all-playlists') {
            self._notify('Оновлення всіх плейлистів…');
            LampaTV.playlistService.refreshAll(function (okCount, total) {
                self._notify('Оновлено плейлистів: ' + okCount + ' з ' + total);
                self.refreshView();
            });
            return true;
        }

        if (action === 'set-epg-url') {
            this._promptText('Введіть URL телепрограми XMLTV (.xml)', LampaTV.Storage.getEpgUrl(), function (url) {
                LampaTV.Storage.setEpgUrl(url);
                if (!url) {
                    self._notify('Посилання на EPG очищено');
                    self.refreshView();
                    return;
                }
                self._notify('Завантаження EPG…');
                LampaTV.epgService.load(url, function (ok, msg) {
                    self._notify((ok ? '✓ ' : '✗ ') + msg);
                    self.refreshView();
                });
            });
            return true;
        }

        if (action === 'refresh-epg') {
            var epgUrl = LampaTV.Storage.getEpgUrl();
            if (!epgUrl) {
                self._notify('Спочатку вкажіть URL телепрограми EPG');
                return true;
            }
            self._notify('Оновлення телепрограми EPG…');
            LampaTV.epgService.load(epgUrl, function (ok, msg) {
                self._notify((ok ? '✓ ' : '✗ ') + msg);
                self.refreshView();
            });
            return true;
        }

        if (action === 'activate-playlist' && id) {
            LampaTV.playlistService.setActivePlaylist(id);
            self._notify('Активний плейлист змінено');
            self.refreshView();
            return true;
        }

        if (action === 'refresh-playlist' && id) {
            self._notify('Оновлення плейлиста…');
            LampaTV.playlistService.refreshPlaylist(id, function (ok, msg) {
                self._notify((ok ? '✓ ' : '✗ ') + msg);
                self.refreshView();
            });
            return true;
        }

        if (action === 'delete-playlist' && id) {
            LampaTV.playlistService.removePlaylist(id);
            self._notify('Плейлист видалено');
            self.refreshView();
            return true;
        }

        return false;
    };

    PlaylistsView.prototype.unmount = function () {
        this._root = null;
    };

    LampaTV.PlaylistsView = PlaylistsView;
})(typeof window !== 'undefined' ? window : global);


// ===== MODULE: src/ui/settings.js =====
(function (global) {
    'use strict';

    var LampaTV = global.LampaTV = global.LampaTV || {};

    var registered = false;

    function registerSettings() {
        if (registered) return;
        if (typeof Lampa === 'undefined' || !Lampa.SettingsApi) return;
        registered = true;

        var KEYS = LampaTV.Storage.KEYS;

        Lampa.SettingsApi.addComponent({
            component: 'lampa_tv',
            name: 'LAMPA TV',
            icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">' +
                '<rect x="2" y="4" width="20" height="14" rx="3" stroke="currentColor" stroke-width="2"/>' +
                '<path d="M9.5 8.5L15.5 11L9.5 13.5V8.5Z" fill="currentColor"/>' +
                '<path d="M8 20H16" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>' +
                '</svg>'
        });

        Lampa.SettingsApi.addParam({
            component: 'lampa_tv',
            param: {
                name: KEYS.PREVIEW_ENABLED,
                type: 'select',
                values: { 'true': 'Увімкнено', 'false': 'Вимкнено' },
                'default': 'true'
            },
            field: {
                name: 'Передперегляд телеканалів',
                description: 'Автоматично запускати міні-вікно трансляції у розділі ТБ'
            },
            onChange: function () {
                LampaTV.events.emit('settings:changed', LampaTV.Storage.getSettings());
            }
        });

        Lampa.SettingsApi.addParam({
            component: 'lampa_tv',
            param: {
                name: KEYS.PREVIEW_MUTED,
                type: 'select',
                values: { 'true': 'Без звуку (рекомендовано)', 'false': 'Зі звуком' },
                'default': 'true'
            },
            field: {
                name: 'Звук у вікні передперегляду',
                description: 'За замовчуванням без звуку для миттєвого запуску на Smart TV'
            },
            onChange: function () {
                LampaTV.events.emit('settings:changed', LampaTV.Storage.getSettings());
            }
        });

        Lampa.SettingsApi.addParam({
            component: 'lampa_tv',
            param: {
                name: KEYS.PREVIEW_DELAY,
                type: 'select',
                values: { '300': '0.3 сек', '600': '0.6 сек', '1000': '1.0 сек', '1500': '1.5 сек' },
                'default': '600'
            },
            field: {
                name: 'Затримка запуску передперегляду',
                description: 'Пауза перед стартом потоку під час швидкого гортання пультом'
            }
        });

        Lampa.SettingsApi.addParam({
            component: 'lampa_tv',
            param: {
                name: KEYS.AUTO_UPDATE_HOURS,
                type: 'select',
                values: { '0': 'Вимкнено', '6': 'Кожні 6 годин', '12': 'Кожні 12 годин', '24': 'Раз на добу' },
                'default': '12'
            },
            field: {
                name: 'Автоматичне оновлення плейлистів',
                description: 'Інтервал фонового оновлення підключених M3U-плейлистів'
            }
        });

        Lampa.SettingsApi.addParam({
            component: 'lampa_tv',
            param: {
                name: KEYS.QUALITY_PREF,
                type: 'select',
                values: { 'auto': 'Автоматично', 'high': 'Найвища', 'medium': 'Середня', 'low': 'Економна' },
                'default': 'auto'
            },
            field: {
                name: 'Бажана якість потоку',
                description: 'Застосовується, якщо джерело підтримує адаптивний HLS-потік'
            }
        });

        Lampa.SettingsApi.addParam({
            component: 'lampa_tv',
            param: {
                name: KEYS.UI_COMPACT,
                type: 'select',
                values: { 'false': 'Стандартний', 'true': 'Компактний' },
                'default': 'false'
            },
            field: {
                name: 'Масштаб інтерфейсу LAMPA TV',
                description: 'Зручний розмір елементів для великих ТВ або невеликих екранів'
            },
            onChange: function () {
                LampaTV.events.emit('settings:changed', LampaTV.Storage.getSettings());
            }
        });

        Lampa.SettingsApi.addParam({
            component: 'lampa_tv',
            param: {
                name: KEYS.UI_ANIMATIONS,
                type: 'select',
                values: { 'true': 'Увімкнено', 'false': 'Вимкнено (для слабких ТВ)' },
                'default': 'true'
            },
            field: {
                name: 'Плавні анімації інтерфейсу',
                description: 'Вимкніть для максимальної швидкодії на старих Smart TV'
            },
            onChange: function () {
                LampaTV.events.emit('settings:changed', LampaTV.Storage.getSettings());
            }
        });

        Lampa.SettingsApi.addParam({
            component: 'lampa_tv',
            param: {
                name: KEYS.EPG_URL,
                type: 'input',
                values: '',
                'default': ''
            },
            field: {
                name: 'Посилання на EPG (XMLTV)',
                description: 'URL файлу телепрограми у форматі XMLTV (.xml)'
            },
            onChange: function (val) {
                if (val && LampaTV.epgService) {
                    LampaTV.epgService.load(val);
                }
            }
        });

        Lampa.SettingsApi.addParam({
            component: 'lampa_tv',
            param: {
                name: KEYS.CORS_PROXY,
                type: 'input',
                values: '',
                'default': ''
            },
            field: {
                name: 'CORS-проксі (опціонально)',
                description: 'Вкажіть лише якщо браузер блокує завантаження плейлиста або EPG'
            }
        });

        Lampa.SettingsApi.addParam({
            component: 'lampa_tv',
            param: {
                name: 'lampa_tv_clear_favs',
                type: 'trigger'
            },
            field: {
                name: 'Очистити обрані канали',
                description: 'Видалити всі телеканали зі списку обраних'
            },
            onChange: function () {
                LampaTV.Storage.set(KEYS.FAVORITES, []);
                LampaTV.events.emit('favorites:changed', {});
                if (Lampa.Noty) Lampa.Noty.show('Список обраних каналів очищено');
            }
        });
    }

    LampaTV.Settings = {
        register: registerSettings
    };
})(typeof window !== 'undefined' ? window : global);


// ===== MODULE: src/main.js =====
(function (global) {
    'use strict';

    var LampaTV = global.LampaTV = global.LampaTV || {};

    function LampaTVComponent(object) {
        var self = this;
        this._object = object || {};
        this._root = null;
        this._nav = null;
        this._section = 'tv';
        this._clockTimer = null;
        this._tvView = new LampaTV.TvView(this);
        this._vodView = new LampaTV.VodView(this);
        this._playlistsView = new LampaTV.PlaylistsView(this);

        this._onCatalogChanged = function () {
            if (self._section === 'tv' && self._root) {
                self._mountCurrentSection();
            } else if (self._section === 'playlists') {
                self._playlistsView.refreshView();
            }
        };

        this._onPlaylistsUpdated = function () {
            if (self._section === 'playlists') {
                self._playlistsView.refreshView();
            }
        };

        this._onEpgUpdated = function () {
            if (self._section === 'playlists') {
                self._playlistsView.refreshView();
            } else if (self._section === 'tv' && self._tvView._selectedChannel) {
                self._tvView._renderEpg(self._tvView._selectedChannel);
            }
        };

        this._onSettingsChanged = function (settings) {
            self._applyVisualSettings(settings);
        };
    }

    LampaTVComponent.prototype._applyVisualSettings = function (settings) {
        if (!this._root) return;
        var s = settings || LampaTV.Storage.getSettings();
        this._root.classList.toggle('ltv-compact', !!s.uiCompact);
        this._root.classList.toggle('ltv-no-anim', !s.uiAnimations);
    };

    LampaTVComponent.prototype.create = function () {
        var wrap = document.createElement('div');
        wrap.innerHTML = LampaTV.Templates.get('app');
        this._root = wrap.firstElementChild;
        this._applyVisualSettings();

        this._nav = new LampaTV.NavigationManager(this._root, {
            onFocus: function (el) {
                if (this._section === 'tv') {
                    this._tvView.onFocusElement(el);
                }
            }.bind(this),
            onEnter: function (el) {
                this._handleAction(el);
            }.bind(this),
            onLeftEdge: function () {
                if (typeof Lampa !== 'undefined' && Lampa.Controller) {
                    Lampa.Controller.toggle('menu');
                }
            }
        });

        LampaTV.events.on('catalog:changed', this._onCatalogChanged);
        LampaTV.events.on('playlists:updated', this._onPlaylistsUpdated);
        LampaTV.events.on('epg:updated', this._onEpgUpdated);
        LampaTV.events.on('settings:changed', this._onSettingsChanged);

        this._startClock();
        LampaTV.playlistService.init();

        var savedEpg = LampaTV.Storage.getEpgUrl();
        if (savedEpg && LampaTV.epgService.getStatus().status === 'idle') {
            LampaTV.epgService.load(savedEpg);
        }

        this.switchSection('tv');
        return this.render();
    };

    LampaTVComponent.prototype._startClock = function () {
        var self = this;
        function tick() {
            if (!self._root) return;
            var el = self._root.querySelector('[data-ltv-clock]');
            if (el) el.textContent = LampaTV.Utils.formatTime(new Date());
        }
        tick();
        this._clockTimer = setInterval(tick, 15000);
    };

    LampaTVComponent.prototype.switchSection = function (sectionId) {
        this._section = sectionId || 'tv';
        if (!this._root) return;

        var tabs = this._root.querySelectorAll('.ltv-nav__item');
        for (var i = 0; i < tabs.length; i++) {
            var active = tabs[i].getAttribute('data-section') === this._section;
            tabs[i].classList.toggle('is-active', active);
        }

        this._mountCurrentSection();
    };

    LampaTVComponent.prototype._mountCurrentSection = function () {
        if (!this._root) return;
        var stage = this._root.querySelector('[data-ltv-stage]');
        if (!stage) return;

        this._tvView.unmount();
        this._vodView.unmount();
        this._playlistsView.unmount();

        if (this._section === 'tv') {
            this._tvView.mount(stage);
            this._nav.focusFirst('.ltv-channel.is-selected, .ltv-channel, .ltv-btn-primary');
        } else if (this._section === 'playlists') {
            this._playlistsView.mount(stage);
            this._nav.focusFirst('.ltv-playlists .ltv-btn-primary');
        } else {
            this._vodView.mount(stage, this._section);
            this._nav.focusFirst('.ltv-card, .ltv-btn-primary');
        }
    };

    LampaTVComponent.prototype._handleAction = function (el) {
        var self = this;
        if (!el) return;

        var sectionAttr = el.getAttribute('data-section');
        if (sectionAttr) {
            this.switchSection(sectionAttr);
            return;
        }

        var action = el.getAttribute('data-action');
        if (action === 'search') {
            if (typeof Lampa !== 'undefined' && Lampa.Input && Lampa.Input.edit) {
                Lampa.Input.edit({
                    title: 'Пошук у LAMPA TV',
                    value: '',
                    free: true,
                    nosave: true
                }, function (val) {
                    self.restoreFocus();
                    if (self._section === 'tv') {
                        self._tvView.setSearch(val);
                    } else if (self._section !== 'playlists') {
                        self._vodView.setSearch(val);
                    }
                });
            }
            return;
        }

        if (action === 'settings') {
            if (typeof Lampa !== 'undefined' && Lampa.Settings && typeof Lampa.Settings.create === 'function') {
                Lampa.Settings.create('lampa_tv');
            } else {
                this.switchSection('playlists');
            }
            return;
        }

        if (this._section === 'tv') {
            this._tvView.onAction(el);
        } else if (this._section === 'playlists') {
            this._playlistsView.onAction(el);
        } else {
            this._vodView.onAction(el);
        }
    };

    LampaTVComponent.prototype.restoreFocus = function () {
        if (typeof Lampa !== 'undefined' && Lampa.Controller) {
            Lampa.Controller.toggle('lampa_tv');
        }
        if (this._nav && !this._nav.getCurrent()) {
            this._nav.focusFirst('.ltv-nav__item.is-active');
        }
    };

    LampaTVComponent.prototype.start = function () {
        var self = this;
        if (typeof Lampa !== 'undefined' && Lampa.Controller) {
            Lampa.Controller.add('lampa_tv', {
                toggle: function () {
                    if (self._nav && !self._nav.getCurrent()) {
                        self._nav.focusFirst('.ltv-channel.is-selected, .ltv-nav__item.is-active');
                    }
                },
                up: function () {
                    if (self._nav) self._nav.move('up');
                },
                down: function () {
                    if (self._nav) self._nav.move('down');
                },
                left: function () {
                    if (self._nav) self._nav.move('left');
                },
                right: function () {
                    if (self._nav) self._nav.move('right');
                },
                enter: function () {
                    if (self._nav) self._nav.activate();
                },
                back: function () {
                    if (Lampa.Activity && typeof Lampa.Activity.backward === 'function') {
                        Lampa.Activity.backward();
                    }
                }
            });
            Lampa.Controller.toggle('lampa_tv');
        }
    };

    LampaTVComponent.prototype.pause = function () {
        LampaTV.playerService.stopPreview();
    };

    LampaTVComponent.prototype.stop = function () {
        LampaTV.playerService.stopPreview();
    };

    LampaTVComponent.prototype.render = function (js) {
        if (js) return this._root;
        return typeof global.$ === 'function' ? global.$(this._root) : this._root;
    };

    LampaTVComponent.prototype.destroy = function () {
        if (this._clockTimer) {
            clearInterval(this._clockTimer);
            this._clockTimer = null;
        }
        LampaTV.events.off('catalog:changed', this._onCatalogChanged);
        LampaTV.events.off('playlists:updated', this._onPlaylistsUpdated);
        LampaTV.events.off('epg:updated', this._onEpgUpdated);
        LampaTV.events.off('settings:changed', this._onSettingsChanged);

        this._tvView.unmount();
        this._vodView.unmount();
        this._playlistsView.unmount();
        LampaTV.playerService.stopPreview();

        if (this._nav) {
            this._nav.destroy();
            this._nav = null;
        }
        if (this._root && this._root.parentNode) {
            this._root.parentNode.removeChild(this._root);
        }
        this._root = null;
    };

    function registerManifest() {
        if (typeof Lampa === 'undefined') return;
        var manifest = {
            type: 'video',
            version: LampaTV.VERSION,
            name: LampaTV.PLUGIN_NAME,
            description: 'Повноцінний IPTV-кінотеатр із телепрограмою EPG, плейлистами M3U/M3U8 та VOD всередині Lampa',
            component: LampaTV.PLUGIN_ID
        };
        try {
            if (!Lampa.Manifest) Lampa.Manifest = {};
            if (Array.isArray(Lampa.Manifest.plugins)) {
                var exists = Lampa.Manifest.plugins.some(function (p) { return p && p.component === manifest.component; });
                if (!exists) Lampa.Manifest.plugins.push(manifest);
            } else if (typeof Lampa.Manifest.plugins === 'object' && Lampa.Manifest.plugins) {
                Lampa.Manifest.plugins[manifest.component] = manifest;
            } else {
                var box = {};
                box[manifest.component] = manifest;
                Lampa.Manifest.plugins = box;
            }
        } catch (e) {}
    }

    function addMenuButton() {
        if (typeof global.$ !== 'function' || typeof Lampa === 'undefined') return;
        if (global.$('.menu .menu__item[data-action="lampa_tv"]').length) return;

        var icon = '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">' +
            '<rect x="2" y="4" width="20" height="14" rx="3" stroke="currentColor" stroke-width="2"/>' +
            '<path d="M9.5 8.5L15.5 11L9.5 13.5V8.5Z" fill="currentColor"/>' +
            '<path d="M8 20H16" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>' +
            '</svg>';

        var item = global.$(
            '<li class="menu__item selector" data-action="lampa_tv">' +
                '<div class="menu__ico">' + icon + '</div>' +
                '<div class="menu__text">LAMPA TV</div>' +
            '</li>'
        );

        item.on('hover:enter', function () {
            Lampa.Activity.push({
                url: '',
                title: 'LAMPA TV',
                component: LampaTV.PLUGIN_ID,
                page: 1
            });
        });

        global.$('.menu .menu__list').eq(0).append(item);
    }

    function startPlugin() {
        if (global.__lampa_tv_started) return;
        global.__lampa_tv_started = true;

        registerManifest();
        if (typeof Lampa !== 'undefined' && Lampa.Component && Lampa.Component.add) {
            Lampa.Component.add(LampaTV.PLUGIN_ID, LampaTVComponent);
        }
        LampaTV.Settings.register();
        addMenuButton();
    }

    LampaTV.Component = LampaTVComponent;
    LampaTV.start = function () {
        if (typeof Lampa === 'undefined') return;
        if (global.appready) {
            startPlugin();
        } else if (Lampa.Listener && Lampa.Listener.follow) {
            Lampa.Listener.follow('app', function (e) {
                if (e.type === 'ready') startPlugin();
            });
            setTimeout(function () {
                if (global.appready) startPlugin();
            }, 1000);
        } else {
            startPlugin();
        }
    };
})(typeof window !== 'undefined' ? window : global);


// ===== EMBEDDED TEMPLATES & BOOTSTRAP =====
(function (global) {
    'use strict';
    var LampaTV = global.LampaTV;
    if (!LampaTV || !LampaTV.Templates) return;
    LampaTV.Templates.register("app", "<div class=\"ltv-root\">\n    <div class=\"ltv-shell\">\n        <header class=\"ltv-header\">\n            <div class=\"ltv-brand\">\n                <div class=\"ltv-brand__mark\">\n                    <svg width=\"20\" height=\"20\" viewBox=\"0 0 24 24\" fill=\"none\">\n                        <path d=\"M8 5.5L19 12L8 18.5V5.5Z\" fill=\"#051618\"/>\n                    </svg>\n                </div>\n                <span class=\"ltv-brand__title\">LAMPA</span>\n                <span class=\"ltv-brand__badge\">TV</span>\n            </div>\n\n            <nav class=\"ltv-nav\" data-ltv-zone=\"nav\">\n                <div class=\"ltv-nav__item ltv-focusable\" data-section=\"tv\">ТБ</div>\n                <div class=\"ltv-nav__item ltv-focusable\" data-section=\"movies\">КІНО</div>\n                <div class=\"ltv-nav__item ltv-focusable\" data-section=\"premieres\">ПРЕМ’ЄРИ</div>\n                <div class=\"ltv-nav__item ltv-focusable\" data-section=\"series\">СЕРІАЛИ</div>\n                <div class=\"ltv-nav__item ltv-focusable\" data-section=\"cartoons\">МУЛЬТФІЛЬМИ</div>\n                <div class=\"ltv-nav__item ltv-focusable\" data-section=\"playlists\">ПЛЕЙЛИСТИ</div>\n            </nav>\n\n            <div class=\"ltv-header__tools\" data-ltv-zone=\"tools\">\n                <div class=\"ltv-tool-btn ltv-focusable\" data-action=\"search\">Пошук</div>\n                <div class=\"ltv-tool-btn ltv-focusable\" data-action=\"settings\">Налаштування</div>\n                <div class=\"ltv-clock\" data-ltv-clock>--:--</div>\n            </div>\n        </header>\n\n        <main class=\"ltv-stage\" data-ltv-stage></main>\n    </div>\n</div>\n");
    LampaTV.Templates.register("tv", "<div class=\"ltv-tv ltv-section-enter\">\n    <section class=\"ltv-tv__left\">\n        <div class=\"ltv-cats\" data-ltv-cats></div>\n        <div class=\"ltv-list-meta\">\n            <span class=\"ltv-list-meta__playlist\" data-ltv-active-playlist>Плейлист не вибрано</span>\n            <span data-ltv-channel-counter>0 каналів</span>\n        </div>\n        <div class=\"ltv-channels\" data-ltv-channels></div>\n    </section>\n\n    <section class=\"ltv-tv__right\">\n        <div class=\"ltv-preview-screen\">\n            <video class=\"ltv-preview-video\" playsinline webkit-playsinline muted></video>\n            <div class=\"ltv-preview-topbar\">\n                <div class=\"ltv-live-pill\">\n                    <span class=\"ltv-live-dot\"></span>\n                    <span>НАЖИВО</span>\n                </div>\n                <div class=\"ltv-stream-badge\" data-ltv-stream-status>Очікування</div>\n            </div>\n            <div class=\"ltv-preview-overlay\" data-ltv-preview-overlay>\n                <div class=\"ltv-spinner\" data-ltv-preview-spinner style=\"display:none;\"></div>\n                <div class=\"ltv-preview-overlay__text\" data-ltv-preview-msg>Оберіть телеканал для перегляду</div>\n            </div>\n        </div>\n\n        <div class=\"ltv-epg-card\">\n            <div class=\"ltv-epg-head\">\n                <div class=\"ltv-epg-channel-title\" data-ltv-epg-channel>Телеканал не обрано</div>\n                <div class=\"ltv-epg-actions\">\n                    <div class=\"ltv-btn-primary ltv-focusable\" data-action=\"fullscreen\">Дивитись на весь екран</div>\n                    <div class=\"ltv-btn-secondary ltv-focusable\" data-action=\"toggle-fav\">В обране</div>\n                </div>\n            </div>\n\n            <div class=\"ltv-epg-now\">\n                <div class=\"ltv-epg-now__row\">\n                    <div class=\"ltv-epg-now__title\" data-ltv-epg-now-title>Телепрограма відсутня</div>\n                    <div class=\"ltv-epg-now__time\" data-ltv-epg-now-time>--:-- – --:--</div>\n                </div>\n                <div class=\"ltv-progress\">\n                    <div class=\"ltv-progress__bar\" data-ltv-epg-progress></div>\n                </div>\n                <div class=\"ltv-epg-now__desc\" data-ltv-epg-now-desc></div>\n            </div>\n\n            <div class=\"ltv-epg-next\">\n                <span class=\"ltv-epg-next__label\">Далі:</span>\n                <span data-ltv-epg-next-title>Немає даних про наступну передачу</span>\n            </div>\n\n            <div class=\"ltv-epg-schedule\" data-ltv-epg-schedule></div>\n        </div>\n    </section>\n</div>\n");
    LampaTV.Templates.register("vod", "<div class=\"ltv-vod ltv-section-enter\">\n    <div class=\"ltv-vod__toolbar\">\n        <div class=\"ltv-cats\" data-ltv-vod-cats></div>\n        <div class=\"ltv-list-meta\">\n            <span data-ltv-vod-counter>0 позицій</span>\n        </div>\n    </div>\n    <div class=\"ltv-vod__grid\" data-ltv-vod-grid></div>\n</div>\n");
    LampaTV.Templates.register("playlists", "<div class=\"ltv-playlists ltv-section-enter\">\n    <div class=\"ltv-playlists__actions\">\n        <div class=\"ltv-btn-primary ltv-focusable\" data-action=\"add-playlist-url\">+ Додати плейлист (URL)</div>\n        <div class=\"ltv-btn-secondary ltv-focusable\" data-action=\"add-playlist-file\">Завантажити файл (.m3u / .m3u8)</div>\n        <div class=\"ltv-btn-secondary ltv-focusable\" data-action=\"refresh-all-playlists\">Оновити всі</div>\n    </div>\n\n    <div class=\"ltv-epg-box\">\n        <div>\n            <div class=\"ltv-pl-card__name\">Телепрограма EPG (XMLTV)</div>\n            <div class=\"ltv-pl-card__url\" data-ltv-epg-url>Джерело EPG не підключено</div>\n        </div>\n        <div class=\"ltv-pl-card__btns\">\n            <div class=\"ltv-btn-secondary ltv-focusable\" data-action=\"set-epg-url\">Вказати URL EPG</div>\n            <div class=\"ltv-btn-secondary ltv-focusable\" data-action=\"refresh-epg\">Оновити EPG</div>\n        </div>\n    </div>\n\n    <div class=\"ltv-playlists__grid\" data-ltv-playlists-grid></div>\n</div>\n");
    if (typeof LampaTV.start === "function") {
        LampaTV.start();
    }
})(typeof window !== "undefined" ? window : global);