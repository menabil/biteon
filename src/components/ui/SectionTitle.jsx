import { cn } from "@/lib/utils";

export const SectionTitle = ({ eyebrow, title, align = "center", light = false }) => {
  const alignment = align === "left" ? "text-left items-start" : "text-center items-center";

  return (
    <div className={cn("flex flex-col gap-3", alignment, light ? "text-white" : "text-ink")}>
      {eyebrow ? (
        <span className="section-pill">
          <i className="ri-restaurant-2-fill" />
          {eyebrow}
        </span>
      ) : null}
      <h2
        className={cn(
          "font-display text-2xl font-semibold sm:text-3xl",
          light ? "text-white" : "text-ink"
        )}
      >
        {title}
      </h2>
    </div>
  );
};

export default SectionTitle;
