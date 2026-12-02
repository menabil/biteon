import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { whyChoose } from "@/data/data";

export const WhyChoose = () => {
  return (
    <section className="section bg-(--theme-surface) text-ink transition-colors duration-300 dark:bg-(--theme-page) dark:text-ink">
      <Container>
        <Reveal className="mb-14">
          <SectionTitle eyebrow="Our Promise" title="Why Choose Biteon?" />
        </Reveal>

        <div className="grid gap-6 md:grid-cols-3">
          {whyChoose.map((item, index) => (
            <Reveal key={item.id} delay={index * 80}>
              <article className="h-full rounded-3xl bg-(--theme-surface)/80 p-8 text-center text-ink ring-1 ring-(--theme-border) transition duration-300 hover:-translate-y-1.5 hover:bg-(--theme-surface) dark:bg-ink/3 dark:text-ink dark:ring-(--theme-border) dark:hover:bg-ink/[0.07]">
                <span
                  className="mx-auto grid h-16 w-16 place-items-center rounded-3xl border border-brand-100 bg-brand-50 text-3xl text-brand-700"
                >
                  <i className={item.icon} />
                </span>
                <h3 className="mt-5 font-display text-xl font-bold">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-700/70 dark:text-ink/60">{item.text}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
};

export default WhyChoose;
