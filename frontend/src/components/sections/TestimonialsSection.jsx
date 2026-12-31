import { useState } from 'react';
import { ExternalLink, Play, Quote, Star } from 'lucide-react';

function InstagramIcon({ className }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

// Helper: converts any Instagram post/reel URL into its embeddable iframe URL
function getInstagramEmbedUrl(url) {
  if (!url) return null;
  const match = url.match(/instagram\.com\/(?:reel|p|tv)\/([A-Za-z0-9_-]+)/);
  if (!match) return null;
  return `https://www.instagram.com/reel/${match[1]}/embed/captioned/`;
}

// Replace photo paths, quotes, and Instagram Reel URLs with your real learner stories anytime
const TESTIMONIALS = [
  {
    id: 'rev-1',
    type: 'review',
    name: 'Karthik M.',
    role: 'Full Stack with Python',
    rating: 5,
    photo: '', // Optional: e.g. '/testimonials/karthik.webp'
    quote:
      'Instead of watching slides, we built a complete LMS and REST API from scratch. Code reviews from the mentors helped me finally understand how real production apps are structured.',
  },
  {
    id: 'rev-2',
    type: 'review',
    name: 'Priya S.',
    role: 'Flutter App Development',
    rating: 5,
    photo: '',
    quote:
      'The step-by-step practice sessions made mobile development feel approachable. I walked out with working Android builds I could actually open and demo during my interview.',
  },
  {
    id: 'rev-3',
    type: 'review',
    name: 'Vignesh R.',
    role: 'Java & Spring Boot',
    rating: 5,
    photo: '',
    quote:
      'Learning inside an active IT company changed how I debug and write backend APIs. Every week had clear tasks, reviews, and practical feedback without wasting time.',
  },
  {
    id: 'reel-1',
    type: 'video',
    name: 'Student Walkthrough',
    role: 'Campus Lab Experience',
    instagramUrl: 'https://www.instagram.com/inovatesolutiontechnology/',
    embedUrl: '', // Paste a real reel URL like 'https://www.instagram.com/reel/ABC123/' to render inline iframe
    caption: 'Inside our Madurai lab — students building, testing, and demoing live projects.',
  },
  {
    id: 'reel-2',
    type: 'video',
    name: 'Project Demo Day',
    role: 'Full Stack & Mobile Batch',
    instagramUrl: 'https://www.instagram.com/inovatesolutiontechnology/',
    embedUrl: '',
    caption: 'Weekly project review highlights and Q&A walkthroughs with our engineering mentors.',
  },
  {
    id: 'reel-3',
    type: 'video',
    name: 'Batch Highlights',
    role: 'IST Learn · IIT Academy',
    instagramUrl: 'https://www.instagram.com/inovatesolutiontechnology/',
    embedUrl: '',
    caption: 'Hands-on coding workshops, team builds, and learner stories from recent batches.',
  },
];

const FILTERS = [
  { id: 'all', label: 'All Stories' },
  { id: 'review', label: 'Written Reviews' },
  { id: 'video', label: 'Instagram Reels' },
];

function LearnerAvatar({ name, photo }) {
  const [imgError, setImgError] = useState(false);
  const initials = name
    .split(' ')
    .map((part) => part[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

  if (photo && !imgError) {
    return (
      <img
        src={photo}
        alt={name}
        onError={() => setImgError(true)}
        className="w-11 h-11 rounded-full object-cover border-2 border-accent shrink-0"
      />
    );
  }

  return (
    <span
      aria-hidden="true"
      className="w-11 h-11 rounded-full bg-[#FEF2F2] border-2 border-accent/70 text-brand text-xs font-extrabold flex items-center justify-center shrink-0"
    >
      {initials}
    </span>
  );
}

function InstagramReelCard({ item }) {
  const [embedFailed, setEmbedFailed] = useState(false);
  const embedSrc = getInstagramEmbedUrl(item.embedUrl);
  const showIframe = Boolean(embedSrc && !embedFailed);

  return (
    <article className="bg-white border border-slate-200 hover:border-brand rounded-2xl overflow-hidden flex flex-col justify-between transition-colors">
      {/* Responsive 4:5 / 9:16 Video Container */}
      <div className="relative aspect-[4/5] w-full bg-[#111827] overflow-hidden">
        {showIframe ? (
          <iframe
            src={embedSrc}
            title={`${item.name} Instagram reel`}
            loading="lazy"
            allow="autoplay; encrypted-media; picture-in-picture"
            allowFullScreen
            onError={() => setEmbedFailed(true)}
            className="w-full h-full border-0 bg-white"
          />
        ) : (
          <div
            className="w-full h-full p-6 flex flex-col justify-between text-white relative"
            style={{
              backgroundImage:
                "linear-gradient(155deg, rgba(112, 16, 16, 0.85) 0%, rgba(190, 28, 28, 0.62) 55%, rgba(17, 17, 17, 0.88) 100%), url('/admin-red-bg.jpg')",
              backgroundSize: 'cover',
              backgroundPosition: 'center',
            }}
          >
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 text-[11px] font-mono font-bold uppercase tracking-wider text-accent">
                <InstagramIcon className="w-3.5 h-3.5" />
                Instagram Reel
              </span>
            </div>

            <div className="flex flex-col items-center text-center gap-3">
              <a
                href={item.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Watch ${item.name} on Instagram`}
                className="w-14 h-14 rounded-full bg-accent hover:bg-accent-dark text-[#111111] flex items-center justify-center shadow-lg transition-transform hover:scale-105"
              >
                <Play className="w-6 h-6 ml-0.5 fill-current" aria-hidden="true" />
              </a>
              <p className="text-xs text-white/85 leading-relaxed max-w-[220px]">
                {item.caption}
              </p>
            </div>

            <a
              href={item.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-1.5 py-2.5 rounded-lg bg-white/15 hover:bg-white/25 border border-white/25 text-xs font-bold text-white transition-colors"
            >
              <span>Watch on Instagram</span>
              <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          </div>
        )}
      </div>

      {/* Footer Info + Reliable Fallback Link */}
      <div className="p-4 flex items-center justify-between gap-3 border-t border-slate-100">
        <div className="min-w-0">
          <p className="text-sm font-bold text-[#111111] truncate">{item.name}</p>
          <p className="text-xs text-slate-500 truncate">{item.role}</p>
        </div>
        <a
          href={item.instagramUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 text-xs font-bold text-brand hover:text-brand-dark shrink-0"
        >
          <span>Open</span>
          <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
        </a>
      </div>
    </article>
  );
}

export default function TestimonialsSection() {
  const [filter, setFilter] = useState('all');

  const visibleItems =
    filter === 'all'
      ? TESTIMONIALS
      : TESTIMONIALS.filter((item) => item.type === filter);

  return (
    <section
      id="testimonials"
      className="scroll-mt-[68px] bg-[#FAF9F7] border-b border-slate-200"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        {/* Clean Header + Filter Tabs */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-8">
          <div>
            <p className="font-mono text-[11px] font-bold uppercase tracking-widest text-brand">
              Learner Stories
            </p>
            <h2 className="mt-1.5 text-2xl sm:text-4xl font-bold tracking-tight text-[#111111] leading-tight">
              What our learners say &amp; build
            </h2>
          </div>

          <div
            className="flex flex-wrap items-center gap-2"
            role="tablist"
            aria-label="Filter testimonials"
          >
            {FILTERS.map((tab) => {
              const active = filter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFilter(tab.id)}
                  className={`px-4 py-2 rounded-lg text-xs font-semibold border transition-colors cursor-pointer ${
                    active
                      ? 'bg-brand border-accent text-white'
                      : 'bg-white border-slate-200 text-slate-700 hover:border-brand hover:text-brand'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Responsive Grid of Written Reviews & Instagram Reel Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {visibleItems.map((item) => {
            if (item.type === 'video') {
              return <InstagramReelCard key={item.id} item={item} />;
            }

            return (
              <article
                key={item.id}
                className="bg-white border border-slate-200 hover:border-brand rounded-2xl p-6 flex flex-col justify-between gap-5 transition-colors"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <div className="flex items-center gap-0.5 text-accent" aria-label={`${item.rating} out of 5 stars`}>
                      {Array.from({ length: item.rating }).map((_, idx) => (
                        <Star
                          key={idx}
                          className="w-4 h-4 fill-current"
                          aria-hidden="true"
                        />
                      ))}
                    </div>
                    <Quote className="w-5 h-5 text-brand/25 shrink-0" aria-hidden="true" />
                  </div>

                  <p className="text-sm text-slate-700 leading-relaxed">
                    &ldquo;{item.quote}&rdquo;
                  </p>
                </div>

                <div className="pt-4 border-t border-slate-100 flex items-center gap-3">
                  <LearnerAvatar name={item.name} photo={item.photo} />
                  <div className="min-w-0">
                    <p className="text-sm font-bold text-[#111111] truncate">{item.name}</p>
                    <p className="text-xs text-slate-500 truncate">{item.role}</p>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
