"use client";

import { useState } from "react";
import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { foodImages } from "@/constants/images";

const VIDEO_SRC = "https://www.youtube.com/embed/--MdohXec7M?autoplay=1&controls=1";

export const VideoCta = () => {
  const [open, setOpen] = useState(false);

  return (
    <section className="story-section">
      <Container className="grid items-center gap-12 py-16 md:py-20 lg:grid-cols-[.95fr_1.05fr]">
        <div className="story-copy">
          <span className="section-pill"><i className="ri-play-circle-line" /> Our Story</span>
          <h2 className="mt-5 font-display text-3xl font-extrabold leading-tight text-white md:text-5xl">Food is not just eating energy. <span>It&apos;s an experience.</span></h2>
          <p className="mt-5 max-w-lg leading-7 text-white/65">At Reshto, every dish is made with passion. From the first aroma to the last bite, we want your meal to feel like a moment worth sharing.</p>
          <button type="button" onClick={() => setOpen(true)} className="story-link mt-7">Watch Our Story <i className="ri-arrow-right-line" /></button>
        </div>
        <div className="story-image-wrap">
          <Image
            src={foodImages.restaurant}
            alt="Inside the Reshto dining room"
            fill
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover"
          />
          <button type="button" onClick={() => setOpen(true)} className="story-play" aria-label="Play Reshto restaurant story"><i className="ri-play-fill" /></button>
          <span className="story-image-caption"><i className="ri-map-pin-2-fill" /> Fresh from our kitchen, made for your table</span>
        </div>
      </Container>
      {open ? (
        <div className="video-modal" role="presentation" onClick={() => setOpen(false)}>
          <div className="video-modal-inner" role="dialog" aria-modal="true" aria-label="Reshto restaurant story" onClick={(event) => event.stopPropagation()}>
            <button type="button" onClick={() => setOpen(false)} className="video-close" aria-label="Close video"><i className="ri-close-line" /></button>
            <div className="aspect-video"><iframe className="h-full w-full" src={VIDEO_SRC} title="Reshto restaurant story" allow="autoplay; encrypted-media; picture-in-picture" allowFullScreen /></div>
          </div>
        </div>
      ) : null}
    </section>
  );
};

export default VideoCta;
