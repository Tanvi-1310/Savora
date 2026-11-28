const galleryImages = [
  {
    image:
      "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=600",
    title: "Fine Dining",
  },
  {
    image:
      "https://images.unsplash.com/photo-1559339352-11d035aa65de?w=600",
    title: "Signature Dishes",
  },
  {
    image:
      "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=600",
    title: "Luxury Interior",
  },
  {
    image:
      "https://images.unsplash.com/photo-1528605248644-14dd04022da1?w=600",
    title: "Desserts",
  },
  {
    image:
      "https://images.unsplash.com/photo-1514933651103-005eec06c04b?w=600",
    title: "Chef's Special",
  },
  {
    image:
      "https://images.unsplash.com/photo-1552566626-52f8b828add9?w=600",
    title: "Outdoor Seating",
  },
];

function Gallery() {
  return (
    <section className="py-20 sm:py-24 bg-[#241811] text-[#F5F0E5]">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <p className="text-xs uppercase tracking-[0.26em] text-[#D99A32] font-semibold">
            Atmosphere
          </p>

          <h2 className="font-serif text-4xl sm:text-5xl font-medium mt-3">
            Experience Savora
          </h2>

          <p className="mt-4 text-sm sm:text-base text-[#F5F0E5]/75 leading-relaxed">
            Discover our warm dining room, signature plates, and evening
            hospitality before your visit.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {galleryImages.map((item) => (
            <figure
              key={item.title}
              className="group relative overflow-hidden rounded-2xl border border-[#A3937D]/25 bg-[#1A110B] shadow-lg"
            >
              <div className="aspect-[4/3] overflow-hidden">
                <img
                  src={item.image}
                  alt={item.title}
                  loading="lazy"
                  className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-105 opacity-90 group-hover:opacity-100"
                />
              </div>

              <div
                className="absolute inset-0 bg-gradient-to-t from-[#1A110B]/90 via-transparent to-transparent pointer-events-none"
                aria-hidden="true"
              />

              <figcaption className="absolute inset-x-0 bottom-0 p-5">
                <span className="font-serif text-xl font-medium text-[#F5F0E5]">
                  {item.title}
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Gallery;
