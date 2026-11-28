import { Link } from "react-router-dom";
import { ArrowRight, Utensils } from "lucide-react";
import { menuItems } from "../../data/menu";

interface DishVisualMeta {
  description: string;
  image: string;
}

const dishMetaById: Record<number, DishVisualMeta> = {
  1: {
    description:
      "Velvety tomato-cashew gravy simmered with charred cottage cheese and fenugreek.",
    image:
      "https://images.unsplash.com/photo-1559339352-11d035aa65de?w=600",
  },
  2: {
    description:
      "Fragrant long-grain basmati steamed with saffron, whole spices, and garden vegetables.",
    image:
      "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=600",
  },
  3: {
    description:
      "Crisp golden crepe folded over spiced potato mash, served with house chutneys.",
    image:
      "https://images.unsplash.com/photo-1552566626-52f8b828add9?w=600",
  },
  4: {
    description:
      "Warm dark-chocolate square with a molten center, finished with sea salt.",
    image:
      "https://images.unsplash.com/photo-1528605248644-14dd04022da1?w=600",
  },
};

function PopularDishes() {
  return (
    <section className="py-20 sm:py-28 bg-scallop-pattern text-[#241811]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* Editorial Menu Header */}
        <div className="text-center max-w-2xl mx-auto">
          <p className="text-xs uppercase tracking-[0.28em] text-[#A3937D] font-semibold">
            From The Kitchen
          </p>

          <h2 className="font-serif text-5xl sm:text-6xl font-medium tracking-wide text-[#241811] mt-3">
            Signature Menu
          </h2>

          <p className="mt-4 text-sm sm:text-base text-[#241811]/70 leading-relaxed">
            Beloved plates prepared fresh to order, balancing classic regional
            flavors with refined presentation.
          </p>
        </div>

        {/* Minimal Translucent Cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-14 mt-20">
          {menuItems.slice(0, 4).map((dish) => {
            const meta = dishMetaById[dish.id];
            const imageSrc = dish.image || meta?.image;

            return (
              <article
                key={dish.id}
                className="group relative rounded-2xl bg-[#FAF7F0]/75 backdrop-blur-sm border border-[#A3937D]/25 px-6 pb-7 pt-20 shadow-sm hover:shadow-xl hover:border-[#D99A32]/60 transition-all duration-300 flex flex-col justify-between"
              >
                {/* Overlapping Circular Dish Medallion */}
                <div className="absolute -top-10 left-1/2 -translate-x-1/2 w-28 h-28 rounded-full overflow-hidden border-4 border-[#FAF7F0] shadow-md bg-[#241811] flex items-center justify-center">
                  {imageSrc ? (
                    <img
                      src={imageSrc}
                      alt={dish.name}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      loading="lazy"
                    />
                  ) : (
                    <Utensils size={28} className="text-[#D99A32]" />
                  )}
                </div>

                <div>
                  <div className="flex items-center justify-between gap-2 text-[11px] uppercase tracking-[0.18em]">
                    <span className="text-[#A5A68C] font-semibold">
                      {dish.category}
                    </span>
                    <span
                      className={
                        dish.available ? "text-[#A5A68C]" : "text-[#A3937D]"
                      }
                    >
                      {dish.available ? "Available" : "Seasonal"}
                    </span>
                  </div>

                  <h3 className="font-serif text-2xl font-semibold text-[#241811] mt-2 leading-snug">
                    {dish.name}
                  </h3>

                  <p className="text-sm text-[#241811]/70 mt-2.5 leading-relaxed">
                    {meta?.description ??
                      "Prepared fresh in-house with hand-selected spices and ingredients."}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-[#A3937D]/20 flex items-center justify-between">
                  <span className="text-lg font-semibold text-[#241811]">
                    ₹{dish.price}
                  </span>

                  <Link
                    to="/menu"
                    className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.16em] font-semibold text-[#D99A32] hover:text-[#241811] transition-colors"
                  >
                    <span>Order</span>
                    <ArrowRight size={14} />
                  </Link>
                </div>
              </article>
            );
          })}
        </div>

        {/* Full Menu CTA */}
        <div className="mt-14 text-center">
          <Link
            to="/menu"
            className="inline-flex items-center gap-2.5 px-8 py-3.5 rounded-full bg-[#241811] text-[#F5F0E5] text-xs uppercase tracking-[0.2em] font-semibold hover:bg-[#D99A32] hover:text-[#241811] transition-colors shadow-sm"
          >
            <span>Explore Full Menu</span>
            <ArrowRight size={15} />
          </Link>
        </div>
      </div>
    </section>
  );
}

export default PopularDishes;
