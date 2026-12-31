import { Link } from "react-router-dom";

export const BuyAndReadBooks = () => {
  return (
    <section className="container mx-auto px-4 lg:px-6 py-12 lg:py-16 max-w-7xl">
      <h1 className="text-center mx-auto text-3xl sm:text-4xl md:text-5xl font-bold text-green-500 leading-tight max-w-4xl mb-6 md:mb-8">
        <span className="text-black">
          Access Your Personal Bookstore Online.
          <br />
        </span>
        <span className="text-green-500">Buy Now</span>
        <span className="text-black">, Read Now!</span>
      </h1>

      <p className="text-center mx-auto text-base md:text-lg text-neutral-800 leading-7 max-w-3xl mb-8 md:mb-12">
        Embark on a literary journey with our curated collection of books –
        where every page holds a new adventure and every cover whispers a
        captivating story.
      </p>

      <div className="flex flex-col sm:flex-row justify-center items-center gap-4 md:gap-6 mb-12 md:mb-16">
        <Link
          to="/signup"
          className="w-full sm:w-auto min-w-[200px] text-center text-white font-semibold text-base transition hover:bg-green-600 bg-green-500 px-10 py-3.5 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2"
        >
          Buy Book
        </Link>
        <Link
          to="/login"
          className="w-full sm:w-auto min-w-[200px] text-center text-green-500 font-semibold text-base transition hover:bg-green-50 border-2 border-green-500 px-10 py-3.5 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2"
        >
          Read Now
        </Link>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5 md:gap-6">
        {[
          { src: "/images/landing/rectangle-45@2x.png", alt: "Readers enjoying books" },
          { src: "/images/landing/rectangle-47@2x.png", alt: "Open book on a desk" },
          { src: "/images/landing/rectangle-46@2x.png", alt: "Stacked books" },
        ].map((img) => (
          <div key={img.src} className="aspect-[12/11] overflow-hidden rounded-xl">
            <img
              loading="lazy"
              src={img.src}
              alt={img.alt}
              className="w-full h-full object-cover"
            />
          </div>
        ))}
      </div>

      <div className="flex flex-col md:flex-row gap-8 md:gap-10 items-center mt-16 md:mt-20">
        <div className="w-full md:w-1/2 aspect-[12/11] overflow-hidden rounded-xl">
          <img
            loading="lazy"
            src="/images/landing/rectangle-48@2x.png"
            alt="Reader with a book"
            className="w-full h-full object-cover"
          />
        </div>

        <div className="w-full md:w-1/2 flex flex-col">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-green-500 leading-tight mb-5">
            <span className="text-black">
              Read Anywhere, Anytime.
            </span>
            <br />
            <span className="text-green-500">Your Library</span>
            <span className="text-black">, Your Rules.</span>
          </h2>
          <p className="text-base md:text-lg text-neutral-800 leading-7 mb-6 md:mb-8">
            Build your personal bookshelf and dive back in whenever inspiration
            strikes. Sync your reading across devices and keep every title
            you love within reach.
          </p>
          <Link
            to="/signup"
            className="inline-block text-center w-full sm:w-auto sm:min-w-[220px] text-white text-base md:text-lg font-semibold transition hover:bg-green-600 bg-green-500 px-8 py-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2"
          >
            Get Started
          </Link>
        </div>
      </div>
    </section>
  );
};
