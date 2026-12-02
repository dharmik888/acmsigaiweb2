// src/pages/EventDetails.jsx
import React, { useState, useEffect } from "react";
import { useParams, Link, useNavigate, useSearchParams } from "react-router-dom";
import { eventsData } from "../data/eventsData";

const TYPE_COLORS = {
  Event: "bg-retroSky",
  Workshop: "bg-retroLime",
  Seminar: "bg-retroCitrus",
  Competition: "bg-retroOrange",
  "Industrial Visit": "bg-retroSky",
  "Expert Talk": "bg-retroLime",
  Other: "bg-retroCitrus",
};

export default function EventDetails() {
  const { eventId } = useParams();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  // Robust lookup supporting id, index, slug, or title
  const event = eventsData.find((e, index) => {
    const currentId = String(e.id ?? e.slug ?? index + 1);
    return currentId === String(eventId);
  });

  if (!event) {
    return (
      <div className="py-20 text-center space-y-4">
        <div className="font-mono text-xs text-retroGreySlate uppercase">
          // 404_EVENT_NOT_FOUND
        </div>
        <h2 className="text-2xl font-black uppercase text-black">
          Event does not exist or was removed.
        </h2>
        <Link
          to="/events"
          className="inline-block bg-retroOrange text-black font-black uppercase text-xs px-4 py-2 rounded-xl border-3 border-black shadow-brutal btn-brutal-press"
        >
          ← Back to Events
        </Link>
      </div>
    );
  }

  // Year the user was viewing on the Events page (falls back to the event's own year)
  const backYear = searchParams.get("year") || event.academicYear;

  const headerBg = TYPE_COLORS[event.type] || "bg-retroSky";

  // Cover image + gallery, de-duplicated, cover first
  const allImages = [
    ...new Set([event.image, ...(event.gallery ?? [])].filter(Boolean)),
  ];

  const [failedImages, setFailedImages] = useState(() => new Set());

  useEffect(() => {
    setFailedImages(new Set());
  }, [eventId]);

  const visibleImages = allImages.filter((img) => !failedImages.has(img));

  return (
    <div className="max-w-7xl mx-auto space-y-8 pb-20 pt-4 px-4 sm:px-6 lg:px-8">
      <div className="flex items-center justify-between">
        <button
          onClick={() =>
            navigate(`/events?year=${encodeURIComponent(backYear)}`)
          }
          className="bg-white hover:bg-slate-100 text-black font-mono text-xs font-black px-4 py-2 rounded-xl border-3 border-black shadow-brutal-sm btn-brutal-press flex items-center gap-2"
        >
          <span>←</span>
          <span>BACK_TO_EVENTS</span>
        </button>

        <span className="font-mono text-xs font-bold text-retroGreySlate">
          EVENT_REF // #{eventId}
        </span>
      </div>

      <article className="bg-white border-3 border-black rounded-3xl shadow-brutal-lg overflow-hidden">
        <div
          className={`p-6 sm:p-10 border-b-3 border-black ${headerBg} space-y-4`}
        >
          <div className="flex flex-wrap items-center gap-3">
            <span className="bg-white text-black font-black text-xs uppercase border-3 border-black px-3.5 py-1 rounded-full shadow-brutal-sm">
              {event.type}
            </span>
            <span className="font-mono text-xs font-bold bg-black text-retroLime px-3 py-1 rounded-xl border-3 border-black shadow-brutal-sm">
              {event.date}
            </span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-black uppercase text-black tracking-tight leading-none">
            {event.title}
          </h1>
        </div>

        <div className="p-6 sm:p-10 bg-white space-y-10">
          <div className="space-y-4">
            <div className="inline-block font-black text-xs md:text-sm uppercase tracking-widest bg-retroYellow text-black border-3 border-black px-4 py-2 shadow-brutal-sm mb-2">
              OVERVIEW
            </div>
            <p className="text-base font-bold text-black/80 leading-relaxed whitespace-pre-wrap">
              {event.description || event.shortDescription}
            </p>
          </div>

          {visibleImages.length > 0 && (
            <section className="space-y-6">
              <div className="inline-block font-black text-xs md:text-sm uppercase tracking-widest bg-retroCitrus text-black border-3 border-black px-4 py-2 shadow-brutal-sm">
                EVENT GALLERY
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {visibleImages.map((image, index) => (
                  <img
                    key={image}
                    src={image}
                    alt={`${event.title} photo ${index + 1}`}
                    loading="lazy"
                    onError={() =>
                      setFailedImages((prev) => new Set(prev).add(image))
                    }
                    className="w-full aspect-[4/3] object-cover border-3 border-black rounded-2xl shadow-brutal-sm"
                  />
                ))}
              </div>
            </section>
          )}

          <div className="pt-8 border-t-3 border-black space-y-12">
            <div>
              <div className="inline-block font-black text-xs md:text-sm uppercase tracking-widest bg-retroLime text-black border-3 border-black px-4 py-2 shadow-brutal-sm mb-6">
                LOGISTICS & METRICS
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 text-sm">
                {event.venue && event.venue !== "N/A" && (
                  <div className="space-y-1 border-l-3 border-retroLime pl-4">
                    <span className="font-bold text-black/60 uppercase text-[10px] tracking-wider block">
                      Venue
                    </span>
                    <span className="font-black text-black uppercase block">
                      {event.venue}
                    </span>
                  </div>
                )}

                {event.mode && (
                  <div className="space-y-1 border-l-3 border-retroLime pl-4">
                    <span className="font-bold text-black/60 uppercase text-[10px] tracking-wider block">
                      Mode
                    </span>
                    <span className="font-black text-black uppercase block">
                      {event.mode}
                    </span>
                  </div>
                )}

                {event.participants && (
                  <div className="space-y-1 border-l-3 border-retroLime pl-4">
                    <span className="font-bold text-black/60 uppercase text-[10px] tracking-wider block">
                      Attendance
                    </span>
                    <span className="font-black text-black uppercase block">
                      {event.participants}
                    </span>
                  </div>
                )}
              </div>
            </div>

            {event.games && event.games.length > 0 && (
              <div className="space-y-6">
                <div className="inline-block font-black text-xs md:text-sm uppercase tracking-widest bg-retroYellow text-black border-3 border-black px-4 py-2 shadow-brutal-sm">
                  GAMES & ATTRACTIONS
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {event.games.map((game, i) => (
                    <div
                      key={i}
                      className="bg-white border-3 border-black rounded-2xl p-5 shadow-brutal-sm space-y-4 flex flex-col justify-between hover:shadow-brutal transition-all"
                    >
                      <div className="space-y-3">
                        <div className="flex flex-wrap items-center gap-2">
                          {game.category && (
                            <span className="bg-retroSky text-black font-black text-[10px] uppercase border-2 border-black px-2 py-0.5 rounded-full">
                              {game.category}
                            </span>
                          )}
                          {game.mode && (
                            <span className="bg-retroLime text-black font-bold text-[10px] uppercase border-2 border-black px-2 py-0.5 rounded-full">
                              {game.mode}
                            </span>
                          )}
                          {game.collaborators && (
                            <span className="font-mono text-[10px] font-bold text-black/60 bg-black/5 px-2 py-0.5 rounded border border-black/20">
                              {game.collaborators}
                            </span>
                          )}
                        </div>
                        <h3 className="font-black text-lg text-black uppercase">
                          {game.name}
                        </h3>
                        <p className="text-xs font-bold text-black/75 leading-relaxed">
                          {game.description}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-start">
              {event.highlights && event.highlights.length > 0 && (
                <div>
                  <div className="inline-block font-black text-xs md:text-sm uppercase tracking-widest bg-retroSky text-black border-3 border-black px-4 py-2 shadow-brutal-sm mb-6">
                    KEY HIGHLIGHTS
                  </div>
                  <ul className="list-disc pl-5 space-y-2 text-sm font-bold text-black/80">
                    {event.highlights.map((h, i) => (
                      <li key={i}>{h}</li>
                    ))}
                  </ul>
                </div>
              )}

              {event.organizers?.length > 0 && (
                <div>
                  <div className="inline-block font-black text-xs md:text-sm uppercase tracking-widest bg-retroCitrus text-black border-3 border-black px-4 py-2 shadow-brutal-sm mb-6">
                    ORGANIZERS & COORDINATORS
                  </div>
                  <ul className="space-y-4 border-l-3 border-retroCitrus pl-4">
                    {event.organizers.map((org, i) => (
                      <li key={i} className="space-y-0.5">
                        <span className="font-black text-sm text-black block">{org.name}</span>
                        <span className="font-bold text-[11px] text-black/60 uppercase block">{org.role}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            {event.speakers?.length > 0 && (
              <div>
                <div className="inline-block font-black text-xs md:text-sm uppercase tracking-widest bg-retroOrange text-black border-3 border-black px-4 py-2 shadow-brutal-sm mb-6">
                  SPEAKERS & RESOURCE PERSONS
                </div>
                <ul className="space-y-3 border-l-3 border-retroOrange pl-4">
                  {event.speakers.map((s, i) => (
                    <li key={i} className="font-black text-black/80 text-sm">
                      {s}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>
      </article>
    </div>
  );
}