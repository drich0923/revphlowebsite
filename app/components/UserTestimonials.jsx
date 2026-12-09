"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { USER_TESTIMONIALS } from "./user-testimonials";
import styles from "./UserTestimonials.module.css";

function durationLabel(seconds) {
  if (!seconds) return null;
  const rounded = Math.round(seconds);
  return `${Math.floor(rounded / 60)}:${String(rounded % 60).padStart(2, "0")}`;
}

export default function UserTestimonials() {
  const [activeId, setActiveId] = useState(null);
  const dialogRef = useRef(null);
  const triggerRef = useRef(null);
  const entries = USER_TESTIMONIALS.filter(
    (item) => /^[a-z0-9]{10}$/.test(item.mediaId || ""),
  );
  const active = entries.find((item) => item.id === activeId);

  useEffect(() => {
    if (activeId && dialogRef.current && !dialogRef.current.open) {
      dialogRef.current.showModal();
    }
  }, [activeId]);

  function close() {
    dialogRef.current?.close();
  }

  function onClose() {
    setActiveId(null);
    triggerRef.current?.focus();
  }

  if (!entries.length) return null;

  return (
    <section className={styles.section} id="user-stories" aria-labelledby="user-stories-title">
      <div className="container">
        <div className={styles.heading}>
          <p className={styles.eyebrow}>In their own words</p>
          <h2 className="h2" id="user-stories-title">Hear what users have to say about us</h2>
          <p className={styles.intro}>Salespeople and managers share how RevPhlo fits into their day.</p>
        </div>
        <div className={styles.grid}>
          {entries.map((item) => (
            <article className={styles.card} key={item.id}>
              <button
                type="button"
                className={styles.poster}
                aria-label={`Watch ${item.name}'s testimonial${item.duration ? `, ${durationLabel(item.duration)}` : ""}`}
                aria-haspopup="dialog"
                onClick={(event) => {
                  triggerRef.current = event.currentTarget;
                  setActiveId(item.id);
                }}
              >
                <Image
                  src={`/testimonials/${item.id}.jpg`}
                  alt={`${item.name}, ${item.role} — RevPhlo customer video testimonial`}
                  width={960}
                  height={540}
                  sizes="(max-width: 768px) 100vw, 33vw"
                  loading="lazy"
                />
                <span className={styles.play} aria-hidden="true">
                  <svg viewBox="0 0 24 24" width="23" height="23"><path d="m9 5 11 7-11 7Z" fill="currentColor" /></svg>
                </span>
                {item.duration && <span className={styles.duration}>{durationLabel(item.duration)}</span>}
              </button>
              <div className={styles.body}>
                <h3>{item.headline}</h3>
                {item.quote && (
                  <p style={{ fontSize: 13.5, lineHeight: 1.55, color: "#4B5563", margin: "6px 0 10px" }}>
                    &ldquo;{item.quote}&rdquo;
                  </p>
                )}
                <p className={styles.name}>{item.name}<span>{item.role}</span></p>
              </div>
            </article>
          ))}
        </div>
      </div>
      <dialog ref={dialogRef} className={styles.dialog} onClose={onClose} aria-labelledby="testimonial-player-title" onClick={(event) => {
        if (event.target === event.currentTarget) {
          const bounds = event.currentTarget.getBoundingClientRect();
          if (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom) close();
        }
      }}>
        {active && <>
          <div className={styles.dialogHeader}>
            <div><h3 id="testimonial-player-title">{active.name}</h3><p>{active.role}</p></div>
            <button type="button" className={styles.close} onClick={close} aria-label="Close testimonial">✕</button>
          </div>
          <div className={styles.player}>
            <iframe
              key={active.mediaId}
              src={`https://fast.wistia.net/embed/iframe/${active.mediaId}?web_component=true&seo=false&autoPlay=true`}
              title={`${active.name} — RevPhlo testimonial`}
              allow="autoplay; fullscreen; picture-in-picture"
              allowFullScreen
            />
          </div>
        </>}
      </dialog>
    </section>
  );
}
