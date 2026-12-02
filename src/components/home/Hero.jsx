"use client";

import Link from "next/link";
import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { foodImages } from "@/constants/images";
import { useLanguage } from "@/context/LanguageContext";

export const Hero = () => {
  const { t } = useLanguage();

  const handleScrollToNext = (event) => {
    event.preventDefault();
    document.getElementById("about")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="home"
      className="hero-section relative isolate overflow-hidden text-white"
    >
      <div className="hero-background" aria-hidden="true">
        <Image
          src={foodImages.restaurant}
          alt="Biteon Restaurant Ambience"
          fill
          priority
          sizes="100vw"
          className="object-cover object-[center_52%]"
        />
      </div>
      <Container className="hero-content relative z-10 flex items-center">
        <div className="hero-copy max-w-3xl">
          <span className="hero-eyebrow">
            <i className="ri-sparkling-2-line" aria-hidden="true" />
            A dining experience to remember
          </span>
          <h1>
            Gather around
            <br />
            <span>something</span> wonderful.
          </h1>
          <p>
            Seasonal ingredients, a thoughtful pour, and the kind of welcome that makes you want to stay for one more course.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/menu" className="btn-brand hero-button">
              {t("hero.exploreMenu", "Explore Menu")} <i className="ri-arrow-right-line" aria-hidden="true" />
            </Link>
            <Link href="/reservation" className="btn-dark hero-button">
              Book a Table
            </Link>
          </div>
          <div className="hero-rating mt-8 flex items-center gap-3">
            <div className="flex -space-x-2" aria-hidden="true">
              {foodImages.chefs.slice(0, 3).map((image) => (
                <Image
                  key={image}
                  src={image}
                  alt=""
                  width={36}
                  height={36}
                  sizes="36px"
                  className="h-9 w-9 rounded-full border-2 border-[#12231d] object-cover"
                  loading="lazy"
                />
              ))}
            </div>
            <span>
              <strong>4.9/5</strong>
              <span className="block text-xs text-white/60">Loved by 2,500+ foodies</span>
            </span>
            <span
              className="ml-1 flex gap-0.5 text-sm text-amber-300"
              aria-label="5 out of 5 stars"
            >
              <i className="ri-star-fill" />
              <i className="ri-star-fill" />
              <i className="ri-star-fill" />
              <i className="ri-star-fill" />
              <i className="ri-star-fill" />
            </span>
          </div>
        </div>

        <div className="hero-art relative mx-auto w-full max-w-[560px]">
          <div className="hero-art-ring" />
          <div className="hero-plate">
            <Image
              src={foodImages.hero}
              alt="Freshly prepared healthy meal with greens and vegetables"
              width={1100}
              height={733}
              sizes="(max-width: 768px) 100vw, 560px"
              fetchPriority="high"
            />
          </div>
          <div className="hero-float-card hero-float-left">
            <span className="hero-float-icon">
              <i className="ri-leaf-line" />
            </span>
            <span>
              <strong>100% Fresh</strong>
              <small>Locally sourced</small>
            </span>
          </div>
          <div className="hero-float-card hero-float-right">
            <span className="hero-float-icon warm">
              <i className="ri-time-line" />
            </span>
            <span>
              <strong>30 min</strong>
              <small>Fast delivery</small>
            </span>
          </div>
        </div>
      </Container>

      {/* Down arrow icon with smooth scroll to next section */}
      <a
        href="#specials"
        onClick={handleScrollToNext}
        className="hero-scroll z-20 animate-bounce hover:scale-110 transition-transform cursor-pointer"
        aria-label="Scroll to next section"
        title="Scroll down to popular dishes"
      >
        <i className="ri-arrow-down-line text-lg" />
      </a>
    </section>
  );
};

export default Hero;
