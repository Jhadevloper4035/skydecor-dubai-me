"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect } from "react";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { fetchEvents, selectEvents, selectEventsStatus } from "@/store/contentSlice";

export default function EventsList() {
  const dispatch = useAppDispatch();
  const events = useAppSelector(selectEvents);
  const status = useAppSelector(selectEventsStatus);

  useEffect(() => {
    dispatch(fetchEvents());
  }, [dispatch]);

  return (
    <section className="flat-spacing sd-events-page">
      <div className="container">
        <div className="sd-events-heading">
          <span className="sd-events-kicker">skydecor Events</span>
          <h3 className="heading">Event Updates & News</h3>
          <p>
            Follow skydecor Dubai events, product showcases, exhibitions, and
            design community sessions.
          </p>
        </div>

        {(status === "idle" || status === "loading") && <p role="status">Loading events...</p>}
        {status === "failed" && <p role="alert">Unable to load events. Please try again later.</p>}
        {status === "succeeded" && events.length === 0 && <p>No events found.</p>}
        <div className="sd-events-grid">
          {events.map((event) => (
            <article className="sd-event-card" key={event.slug}>
              <Link
                href={`/events/${event.slug}`}
                className="sd-event-card__image"
              >
                <Image
                  src={event.coverImage}
                  alt={event.title}
                  width={720}
                  height={480}
                />
              </Link>
              <div className="sd-event-card__body">
                <div className="sd-event-card__meta">
                  <span>
                    <i className="far fa-calendar" />
                    {event.date}
                  </span>
                  <span>
                    <i className="fas fa-location-dot" />
                    {event.location}
                  </span>
                </div>
                <h4>
                  <Link href={`/events/${event.slug}`} className="link">
                    {event.title}
                  </Link>
                </h4>
                <p>{event.excerpt}</p>
                <Link href={`/events/${event.slug}`} className="btn-line">
                  Know More
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
