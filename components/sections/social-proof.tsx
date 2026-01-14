export function SocialProof() {
  const logos = [
    { name: "TechCorp", width: 158, height: 48 },
    { name: "InnovateLab", width: 158, height: 48 },
    { name: "CloudTech", width: 158, height: 48 },
    { name: "DataFlow", width: 158, height: 48 },
    { name: "DevStudio", width: 158, height: 48 },
  ];

  return (
    <section className="bg-gray-50 py-16">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="text-center">
          <p className="text-base font-semibold text-gray-600">
            Trusted by innovative teams worldwide
          </p>
        </div>
        <div className="mx-auto mt-10 grid max-w-lg grid-cols-4 items-center gap-x-8 gap-y-10 sm:max-w-xl sm:grid-cols-6 sm:gap-x-10 lg:mx-0 lg:max-w-none lg:grid-cols-5">
          {logos.map((logo) => (
            <div key={logo.name} className="col-span-2 flex justify-center lg:col-span-1">
              <div className="h-12 flex items-center justify-center text-gray-400 font-bold text-lg">
                {logo.name}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
