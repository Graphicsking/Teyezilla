const testimonials = [
  {
    quote:
      "Lorem ipsum dolor sit amet consectetur. Vulputate magna lobortis massa neque adipiscing sed rhoncus. Euismod etiam at vel aliquet enim tellus pharetra et. Aliquet elit quis in viverra egestas amet. Iaculis sed ultrices vulputate magna ac consequat pulvinar. Volutpat ut tempor hendrerit ac bibendum.",
    author: "Esther Doe",
    date: "Jan 2025",
  },
  {
    quote:
      "Lorem ipsum dolor sit amet consectetur. Vulputate magna lobortis massa neque adipiscing sed rhoncus. Euismod etiam at vel aliquet enim tellus pharetra et. Aliquet elit quis in viverra egestas amet. Iaculis sed ultrices vulputate magna ac consequat pulvinar. Volutpat ut tempor hendrerit ac bibendum.",
    author: "Esther Doe",
    date: "Jan 2025",
  },
  {
    quote:
      "Lorem ipsum dolor sit amet consectetur. Vulputate magna lobortis massa neque adipiscing sed rhoncus. Euismod etiam at vel aliquet enim tellus pharetra et. Aliquet elit quis in viverra egestas amet. Iaculis sed ultrices vulputate magna ac consequat pulvinar. Volutpat ut tempor hendrerit ac bibendum.",
    author: "Esther Doe",
    date: "Jan 2025",
  },
];

function StarRating() {
  return (
    <div className="flex gap-0.5 text-[#ff9f1c]" aria-label="5 out of 5 stars">
      {Array.from({ length: 5 }).map((_, index) => (
        <svg
          key={index}
          aria-hidden="true"
          viewBox="0 0 20 20"
          className="h-4 w-4 fill-current"
        >
          <path d="m10 1.5 2.5 5.1 5.6.8-4 3.9.9 5.5-5-2.6-5 2.6.9-5.5-4-3.9 5.6-.8L10 1.5Z" />
        </svg>
      ))}
    </div>
  );
}

function TestimonialCard({
  testimonial,
}: {
  testimonial: (typeof testimonials)[number];
}) {
  return (
    <article className="bg-[#356f96] px-8 py-8 text-neutral-white md:px-8 lg:px-8">
      <StarRating />
      <blockquote className="mt-5 text-[16px] font-normal leading-[1.4]">
        {testimonial.quote}
      </blockquote>
      <footer className="mt-4">
        <p className="text-[16px] font-bold leading-[1.4]">{testimonial.author}</p>
        <p className="mt-2 text-[16px] font-normal leading-[1.4]">{testimonial.date}</p>
      </footer>
    </article>
  );
}

export function TestimonialsSection() {
  return (
    <section
      className="bg-neutral-zircon px-6 py-16 text-neutral-black md:px-10 lg:px-12 lg:py-[84px]"
      aria-labelledby="testimonials-heading"
    >
      <div className="mx-auto w-full max-w-[1202px]">
        <h2
          id="testimonials-heading"
          className="text-center text-[34px] font-bold leading-[1.2] text-neutral-black md:text-[36px]"
        >
          What Our Clients Say About Us
        </h2>

        <div className="mt-8 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {testimonials.map((testimonial, index) => (
            <TestimonialCard
              key={`${testimonial.author}-${testimonial.date}-${index}`}
              testimonial={testimonial}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
