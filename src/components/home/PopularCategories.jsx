"use client";

import { useState } from "react";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { SafeImage } from "@/components/ui/SafeImage";
import { useStore } from "@/context/StoreContext";
import { FoodQuickViewModal } from "@/components/ui/FoodQuickViewModal";
import { formatUsd } from "@/lib/formatUsd";

export const PopularCategories = () => {
  const { menuItems } = useStore();
  const [quickViewDish, setQuickViewDish] = useState(null);

  return (
    <section
      id="specials"
      className="section signature-section bg-(--theme-surface) transition-colors duration-300 dark:bg-(--theme-surface)"
    >
      {quickViewDish && (
        <FoodQuickViewModal
          dish={quickViewDish}
          onClose={() => setQuickViewDish(null)}
        />
      )}

      <Container>
        <Reveal className="signature-heading">
          <div>
            <span className="story-kicker">
              <span aria-hidden="true" />
              From our kitchen
            </span>
            <h2>Signatures worth<br className="hidden sm:block" /> slowing down for.</h2>
          </div>
          <Link href="/menu" className="story-text-link">
            See the full menu <i className="ri-arrow-right-line" aria-hidden="true" />
          </Link>
        </Reveal>

        <div className="signature-grid">
          {menuItems.slice(0, 4).map((item, index) => {
            return (
              <Reveal key={item.cartId} delay={index * 65}>
                <article
                  onClick={() => setQuickViewDish(item)}
                  className="signature-card group cursor-pointer relative"
                >
                  <div className="signature-image">
                    <SafeImage
                      src={item.image}
                      alt={item.menuItemName}
                      className="transition-transform duration-700 group-hover:scale-105"
                    />
                    <span className="signature-number">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <div className="signature-card-copy">
                    <div>
                      <h3>{item.menuItemName}</h3>
                      <p>{item.menuItemDesc}</p>
                    </div>
                    <span className="signature-price">{formatUsd(item.menuItemPrice)}</span>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </Container>
    </section>
  );
};

export default PopularCategories;
