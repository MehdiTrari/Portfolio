"use client";

import { useEffect, useId, useRef, useState } from "react";
import Image from "next/image";
import { ChevronLeftIcon, ChevronRightIcon, Cross2Icon, ExternalLinkIcon, MagnifyingGlassIcon } from "@radix-ui/react-icons";
import { content, type Locale } from "./content";

type ProjectImage = (typeof content.fr.projects)[number]["images"][number];

export default function ProjectPreview({ images, title, locale }: {
  images: ProjectImage[];
  title: string;
  locale: Locale;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [isOpen, setIsOpen] = useState(false);
  const [activeImage, setActiveImage] = useState(0);
  const gesture = useRef<{ id: number; x: number; y: number } | null>(null);
  const suppressClick = useRef(false);
  const image = images[activeImage];
  const hasGallery = images.length > 1;
  const titleId = useId();
  const labels = content[locale].a11y;

  function changeImage(direction: number) {
    setActiveImage((current) => (current + direction + images.length) % images.length);
  }

  function startSwipe(event: React.PointerEvent<HTMLElement>) {
    suppressClick.current = false;
    if (!hasGallery || event.button !== 0) return;
    event.stopPropagation();
    gesture.current = { id: event.pointerId, x: event.clientX, y: event.clientY };
    event.currentTarget.setPointerCapture(event.pointerId);
  }

  function endSwipe(event: React.PointerEvent<HTMLElement>) {
    const start = gesture.current;
    gesture.current = null;
    if (!start || start.id !== event.pointerId) return;
    const dx = event.clientX - start.x;
    const dy = event.clientY - start.y;
    if (Math.abs(dx) >= 40 && Math.abs(dx) > Math.abs(dy) * 1.3) {
      suppressClick.current = true;
      changeImage(dx < 0 ? 1 : -1);
    }
  }

  function handleKeys(event: React.KeyboardEvent<HTMLElement>) {
    if (!hasGallery || (event.key !== "ArrowLeft" && event.key !== "ArrowRight")) return;
    event.stopPropagation();
    event.preventDefault();
    changeImage(event.key === "ArrowRight" ? 1 : -1);
  }

  function imageControls() {
    if (!hasGallery) return null;
    return (
      <div className="project-image-navigation" role="group" aria-label={`${labels.imageNavigation} ${title}`}>
        <button type="button" aria-label={labels.previousImage} onClick={() => changeImage(-1)}>
          <ChevronLeftIcon aria-hidden />
        </button>
        <span role="status" aria-live="polite" aria-atomic="true" aria-label={`${labels.image} ${activeImage + 1} ${labels.of} ${images.length}`}>
          {activeImage + 1} / {images.length}
        </span>
        <button type="button" aria-label={labels.nextImage} onClick={() => changeImage(1)}>
          <ChevronRightIcon aria-hidden />
        </button>
      </div>
    );
  }

  useEffect(() => {
    if (!isOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = previousOverflow; };
  }, [isOpen]);

  return (
    <>
      <div className="project-gallery" data-gallery={hasGallery} onKeyDown={handleKeys}>
        <button
          className="project-preview"
          type="button"
          style={{ backgroundColor: image.background }}
          aria-label={`${labels.enlargeImage} ${title}`}
          aria-haspopup="dialog"
          onPointerDown={startSwipe}
          onPointerUp={endSwipe}
          onPointerCancel={() => { gesture.current = null; }}
          onClick={() => {
            if (suppressClick.current) {
              suppressClick.current = false;
              return;
            }
            dialog.current?.showModal();
            setIsOpen(true);
          }}
        >
          <Image
            src={image.preview}
            alt={image.alt}
            fill
            sizes="(max-width: 720px) 86vw, (max-width: 1000px) 68vw, 660px"
            draggable={false}
          />
          <span className="project-preview-action" aria-hidden="true">
            <MagnifyingGlassIcon /> {labels.preview}
          </span>
        </button>
        {imageControls()}
      </div>
      <dialog
        className="project-image-dialog"
        ref={dialog}
        aria-labelledby={titleId}
        onPointerDown={(event) => event.stopPropagation()}
        onPointerUp={(event) => event.stopPropagation()}
        onClose={() => setIsOpen(false)}
        onKeyDown={(event) => {
          event.stopPropagation();
          handleKeys(event);
        }}
        onClick={(event) => {
          if (event.target !== event.currentTarget) return;
          const bounds = event.currentTarget.getBoundingClientRect();
          if (event.clientX < bounds.left || event.clientX > bounds.right ||
              event.clientY < bounds.top || event.clientY > bounds.bottom) dialog.current?.close();
        }}
      >
        <div className="project-image-header">
          <div>
            <small>{labels.projectScreenshot}</small>
            <h2 id={titleId}>{title}</h2>
          </div>
          <button type="button" className="theme-toggle" aria-label={labels.closeImage} onClick={() => dialog.current?.close()}>
            <Cross2Icon aria-hidden />
          </button>
        </div>
        <div
          className="project-image-stage"
          data-gallery={hasGallery}
          style={{ backgroundColor: image.background }}
          onPointerDown={startSwipe}
          onPointerUp={endSwipe}
          onPointerCancel={() => { gesture.current = null; }}
        >
          {isOpen && (
            <Image src={image.src} alt={image.alt} width={image.width} height={image.height} draggable={false} unoptimized />
          )}
        </div>
        <div className="project-image-footer">
          {imageControls()}
          <a className="text-link" href={image.src} target="_blank" rel="noreferrer">
            {labels.openImage} <ExternalLinkIcon aria-hidden />
          </a>
        </div>
      </dialog>
    </>
  );
}
