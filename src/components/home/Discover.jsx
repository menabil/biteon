import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { SafeImage } from "@/components/ui/SafeImage";
import { foodImages } from "@/constants/images";

export const Discover = () => (
  <section
    id="about"
    className="story-intro section bg-(--theme-surface) transition-colors duration-300 dark:bg-(--theme-page)"
  >
    <Container className="grid items-center gap-12 lg:grid-cols-[.94fr_1.06fr] lg:gap-20">
      <Reveal className="story-portrait">
        <SafeImage
          src={foodImages.chefs[1]}
          alt="A Biteon chef preparing a dish with care"
        />
        <div className="story-portrait-note">
          <span className="story-portrait-mark">B</span>
          <span>
            <strong>Rooted in good company</strong>
            <small>Thoughtful dining, every day</small>
          </span>
        </div>
      </Reveal>

      <Reveal delay={100} className="story-intro-copy">
        <span className="story-kicker">
          <span aria-hidden="true" />
          Our story
        </span>
        <h2>
          Honest ingredients.
          <br />
          <em>Unforgettable evenings.</em>
        </h2>
        <p>
          Biteon began with a simple idea: bring people closer around food made
          with care. We work with the seasons, honor every ingredient, and make
          room at the table for the moments that matter.
        </p>
        <p>
          Come as you are. We&apos;ll take care of the rest, one thoughtful
          course at a time.
        </p>
        <div className="story-signature">
          <span className="story-signature-rule" aria-hidden="true" />
          <span>
            <strong>Good food, shared slowly.</strong>
            <small>The Biteon kitchen</small>
          </span>
        </div>
        <div className="mt-6 flex flex-wrap gap-4">
          <Link href="/about" className="story-text-link">
            Read our full story <i className="ri-arrow-right-line" aria-hidden="true" />
          </Link>
          <Link href="/reservation" className="story-text-link">
            Find your seat <i className="ri-calendar-line" aria-hidden="true" />
          </Link>
        </div>
      </Reveal>
      <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
        <Reveal className="about-photo-wrap">
          <SafeImage src={foodImages.restaurant} alt="Warm and welcoming Biteon dining room" />
          <div className="about-photo-note dark:bg-(--theme-surface)/90 dark:border-(--theme-border) dark:text-ink">
            <span className="about-note-icon dark:bg-ink/10 dark:text-brand-300">
              <i className="ri-restaurant-2-line" />
            </span>
            <span>
              <strong className="dark:text-ink">Made fresh, every day</strong>
              <small className="dark:text-ink/60">Good food brings us together</small>
            </span>
          </div>
        </Reveal>
        <Reveal delay={100}>
          <span className="section-pill dark:bg-brand-900/40 dark:text-brand-300">
            <i className="ri-leaf-line" /> Made With Care
          </span>
          <h3 className="mt-5 font-display text-3xl font-extrabold leading-tight text-ink dark:text-ink md:text-4xl">
            Good food, <span className="text-brand dark:text-brand-300">good mood</span> &mdash; that&apos;s the Biteon way.
          </h3>
          <p className="mt-5 leading-7 text-ink-700/65 dark:text-ink/60">
            We believe a great meal begins with ingredients you can feel good about. Our kitchen brings together honest produce, bold flavors, and the warmth of a meal shared with friends.
          </p>
          <div className="mt-7 space-y-5">
            {reasons.map((reason) => (
              <div key={reason.title} className="about-reason">
                <span className="about-reason-icon dark:bg-ink/10 dark:text-brand-300">
                  <i className={reason.icon} />
                </span>
                <span>
                  <strong className="dark:text-ink">{reason.title}</strong>
                  <small className="dark:text-ink/60">{reason.text}</small>
                </span>
              </div>
            ))}
          </div>
          <a href="#menu" className="btn-brand mt-8">
            Explore Our Menu <i className="ri-arrow-right-line" />
          </a>
        </Reveal>
      </div>
    </Container>
  </section>
);

export default Discover;
