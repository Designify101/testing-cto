export function Testimonials() {
  const testimonials = [
    {
      content:
        "AI IDE has completely transformed how our team builds software. The AI suggestions are incredibly accurate and save us hours every day.",
      author: "Sarah Chen",
      role: "CTO at TechStartup",
      avatar: "SC",
    },
    {
      content:
        "The real-time collaboration features are game-changing. We can pair program seamlessly, no matter where team members are located.",
      author: "Michael Rodriguez",
      role: "Lead Developer at InnovateLab",
      avatar: "MR",
    },
    {
      content:
        "From zero to deployed in minutes. The integrated deployment pipeline has drastically reduced our time to market.",
      author: "Emily Watson",
      role: "Engineering Manager at CloudTech",
      avatar: "EW",
    },
  ];

  return (
    <section className="bg-white py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
            Loved by developers worldwide
          </h2>
          <p className="mt-4 text-lg leading-8 text-gray-600">
            See what developers are saying about AI IDE
          </p>
        </div>
        <div className="mx-auto mt-16 grid max-w-2xl grid-cols-1 gap-8 lg:mx-0 lg:max-w-none lg:grid-cols-3">
          {testimonials.map((testimonial) => (
            <div
              key={testimonial.author}
              className="flex flex-col justify-between rounded-2xl bg-gray-50 p-8"
            >
              <div>
                <div className="flex gap-x-1 text-indigo-600">
                  {[...Array(5)].map((_, i) => (
                    <svg key={i} className="h-5 w-5" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
                <p className="mt-4 text-base leading-7 text-gray-700">{testimonial.content}</p>
              </div>
              <div className="mt-6 flex items-center gap-x-4">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-indigo-600 text-sm font-semibold text-white">
                  {testimonial.avatar}
                </div>
                <div>
                  <div className="font-semibold text-gray-900">{testimonial.author}</div>
                  <div className="text-sm text-gray-600">{testimonial.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
