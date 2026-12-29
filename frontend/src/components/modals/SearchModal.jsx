import { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowRight, Search, X } from 'lucide-react';
import { searchCurriculum } from '../../api/client';
import { useCurriculum } from '../../context/CurriculumContext';
import { useModalFocus } from '../../hooks/useModalFocus';

export default function SearchModal() {
  const {
    isSearchOpen,
    setIsSearchOpen,
    tracks,
    setActiveTrackSlug,
    setActiveLevel,
  } = useCurriculum();

  const [query, setQuery] = useState('');
  const [results, setResults] = useState([]);
  const inputRef = useRef(null);
  const modalRef = useRef(null);

  useModalFocus(isSearchOpen, () => setIsSearchOpen(false), modalRef, inputRef);

  const localFallbackResults = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    const matches = [];
    for (const track of tracks) {
      if (track.title.toLowerCase().includes(q) || track.summary.toLowerCase().includes(q)) {
        matches.push({
          type: 'track',
          track_slug: track.slug,
          level: 'Beginner',
          title: track.title,
          subtitle: track.summary,
        });
      }
      for (const [lvlName, lvlData] of Object.entries(track.levels || {})) {
        if (
          lvlData.capstone_title.toLowerCase().includes(q) ||
          (lvlData.tech_tags || []).some((t) => t.toLowerCase().includes(q))
        ) {
          matches.push({
            type: 'capstone',
            track_slug: track.slug,
            level: lvlName,
            title: `${track.short_label} (${lvlName}) — ${lvlData.capstone_title}`,
            subtitle: (lvlData.tech_tags || []).join(', '),
          });
        }
        for (const mod of lvlData.modules || []) {
          const topicMatch = (mod.topics || []).some((t) => t.toLowerCase().includes(q));
          if (mod.title.toLowerCase().includes(q) || topicMatch) {
            matches.push({
              type: 'module',
              track_slug: track.slug,
              level: lvlName,
              title: `Phase ${mod.phase_number}: ${mod.title}`,
              subtitle: `${track.short_label} • ${lvlName} • ${mod.hours} hrs`,
            });
          }
        }
      }
    }
    return matches.slice(0, 12);
  }, [query, tracks]);

  useEffect(() => {
    const q = query.trim();
    if (!q) {
      setResults([]);
      return;
    }

    let cancelled = false;
    searchCurriculum(q)
      .then((apiResults) => {
        if (!cancelled) setResults(apiResults);
      })
      .catch(() => {
        if (!cancelled) setResults(localFallbackResults);
      });

    return () => {
      cancelled = true;
    };
  }, [query, localFallbackResults]);

  if (!isSearchOpen) return null;

  const displayedResults = results.length > 0 ? results : localFallbackResults;

  const handleSelect = (item) => {
    setActiveTrackSlug(item.track_slug);
    if (item.level) setActiveLevel(item.level);
    setIsSearchOpen(false);
    setQuery('');
    document.getElementById('curriculum-explorer')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-slate-900/50 pt-20 p-4"
      role="dialog"
      aria-modal="true"
      aria-label="Search curriculum"
      onClick={() => setIsSearchOpen(false)}
    >
      <div
        ref={modalRef}
        className="bg-white border border-neutral-300 rounded-xs max-w-xl w-full overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 px-4 py-3 border-b border-slate-200">
          <Search className="w-4 h-4 text-slate-400 shrink-0" aria-hidden="true" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search tracks, tools (e.g., React, Flask, Flutter, Docker)..."
            className="w-full text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none"
          />
          <button
            type="button"
            onClick={() => setIsSearchOpen(false)}
            aria-label="Close search"
            className="text-slate-400 hover:text-slate-700 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="max-h-80 overflow-y-auto divide-y divide-slate-100">
          {!query.trim() ? (
            <div className="px-4 py-6 text-xs text-slate-500 text-center">
              Type a technology, track, or topic to jump directly to its syllabus.
            </div>
          ) : displayedResults.length === 0 ? (
            <div className="px-4 py-6 text-xs text-slate-500 text-center">
              No matching tracks or modules found for &ldquo;{query}&rdquo;.
            </div>
          ) : (
            displayedResults.map((item, idx) => (
              <button
                key={`${item.track_slug}-${item.level}-${idx}`}
                type="button"
                onClick={() => handleSelect(item)}
                className="w-full px-4 py-3 text-left hover:bg-slate-50 flex items-center justify-between gap-3 transition-colors cursor-pointer"
              >
                <div>
                  <div className="text-sm font-medium text-slate-900">{item.title}</div>
                  <div className="text-xs text-slate-500 mt-0.5 line-clamp-1">{item.subtitle}</div>
                </div>
                <ArrowRight className="w-4 h-4 text-slate-400 shrink-0" aria-hidden="true" />
              </button>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
