import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, MessageSquareQuote, Star } from 'lucide-react';

interface FeedbackItem {
  name: string;
  quote: string;
}

const feedbacks: FeedbackItem[] = [
  {
    name: 'Hanurita',
    quote: 'I received excellent guidance in choosing the right college and course',
  },
  {
    name: 'Mohamed Arsath',
    quote: 'The team helped me find the right course for my future',
  },
  {
    name: 'Ebinesh',
    quote:
      'I had a wonderful experience throughout my admission process. The team was very supportive and provided clear guidance about courses, colleges, and career opportunities. They patiently answered all my questions and helped me choose the right course. I truly appreciate their dedication and support.',
  },
];

export function StudentFeedbackSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % feedbacks.length);
    }, 3000);
    return () => clearInterval(timer);
  }, [isPaused]);

  const current = feedbacks[activeIndex];

  return (
    <section
      id="feedbacks"
      className="border-b border-slate-200 bg-[#F8FAFC] py-10 sm:py-12 lg:py-14"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-amber-200 bg-amber-50 px-3.5 py-1 text-xs font-bold tracking-wider text-amber-800 uppercase">
            <MessageSquareQuote className="h-3.5 w-3.5 text-amber-600" />
            <span>Student Feedbacks</span>
          </div>
          <h2 className="font-display mt-3 text-2xl font-extrabold tracking-tight text-[#0F2239] sm:text-3xl lg:text-4xl">
            What Our Students Say
          </h2>
        </div>

        {/* Auto-Scrolling 3s Feedback Card */}
        <div
          className="relative mt-7 rounded-3xl border-2 border-slate-200/90 bg-white p-6 sm:p-8 lg:p-10 shadow-md shadow-slate-900/5 transition-all"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          {/* 5 Stars */}
          <div className="flex items-center justify-center gap-1 text-amber-400" aria-label="5 out of 5 stars">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star key={i} className="h-5 w-5 fill-amber-400 text-amber-400" />
            ))}
          </div>

          {/* Quote */}
          <blockquote className="mt-5 text-center text-sm sm:text-base lg:text-lg font-medium leading-relaxed text-slate-700 max-w-3xl mx-auto min-h-[84px] flex items-center justify-center">
            &ldquo;{current.quote}&rdquo;
          </blockquote>

          {/* Student Name */}
          <div className="mt-5 text-center">
            <p className="font-display text-base sm:text-lg font-extrabold text-[#0F2239]">
              {current.name}
            </p>
            <p className="text-xs font-semibold text-slate-500">
              Guided Student • College APA
            </p>
          </div>

          {/* Controls: Prev / Dots / Next */}
          <div className="mt-6 flex items-center justify-center gap-4">
            <button
              type="button"
              onClick={() =>
                setActiveIndex((prev) => (prev - 1 + feedbacks.length) % feedbacks.length)
              }
              aria-label="Previous feedback"
              className="flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-600 hover:border-[#2563EB] hover:text-[#2563EB] transition-colors"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>

            <div className="flex items-center gap-2">
              {feedbacks.map((fb, idx) => (
                <button
                  key={fb.name}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  aria-label={`Show feedback from ${fb.name}`}
                  className={`h-2.5 rounded-full transition-all ${
                    idx === activeIndex
                      ? 'w-7 bg-[#2563EB]'
                      : 'w-2.5 bg-slate-300 hover:bg-slate-400'
                  }`}
                />
              ))}
            </div>

            <button
              type="button"
              onClick={() => setActiveIndex((prev) => (prev + 1) % feedbacks.length)}
              aria-label="Next feedback"
              className="flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-600 hover:border-[#2563EB] hover:text-[#2563EB] transition-colors"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
