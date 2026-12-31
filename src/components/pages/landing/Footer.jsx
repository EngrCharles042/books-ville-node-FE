const columns = [
  {
    title: "Product",
    links: ["Overview", "Features", "Solutions", "Tutorials", "Pricing", "Releases"],
  },
  {
    title: "Company",
    links: ["About us", "Careers", "Press", "News", "Media kit", "Contact"],
  },
  {
    title: "Resources",
    links: ["Blog", "Newsletter", "Events", "Help centre", "Tutorials", "Support"],
  },
  {
    title: "Social",
    links: ["Twitter", "LinkedIn", "Facebook", "GitHub", "AngelList", "Dribbble"],
  },
  {
    title: "Legal",
    links: ["Terms", "Privacy", "Cookies", "Licenses", "Settings", "Contact"],
  },
];

const socialIcons = [
  { label: "Twitter", d: "M22 5.9a8.3 8.3 0 01-2.4.7 4.1 4.1 0 001.8-2.3 8.3 8.3 0 01-2.6 1 4.1 4.1 0 00-7 3.7A11.6 11.6 0 013 4.8a4.1 4.1 0 001.3 5.5A4 4 0 012.4 10v.1a4.1 4.1 0 003.3 4 4.1 4.1 0 01-1.9.1 4.1 4.1 0 003.8 2.8A8.3 8.3 0 012 18.6 11.7 11.7 0 008.3 20c7.5 0 11.6-6.2 11.6-11.6v-.5A8.4 8.4 0 0022 5.9z" },
  { label: "LinkedIn", d: "M4.98 3.5A2.5 2.5 0 112.5 6a2.5 2.5 0 012.48-2.5zM3 8h4v12H3V8zm7 0h3.8v1.7h.1A4.2 4.2 0 0117 7.7c4 0 4.8 2.6 4.8 6V20h-4v-5.6c0-1.3 0-3-1.9-3s-2.1 1.4-2.1 2.9V20h-4V8z" },
  { label: "Facebook", d: "M13 22v-8h3l.5-4H13V7.6c0-1.1.3-1.9 2-1.9h2.1V2.1c-.4 0-1.6-.1-3-.1-3 0-5 1.8-5 5.1V10H6v4h3.1v8H13z" },
  { label: "GitHub", d: "M12 2a10 10 0 00-3.2 19.5c.5.1.7-.2.7-.5v-1.8c-2.8.6-3.4-1.3-3.4-1.3-.4-1.1-1-1.4-1-1.4-.9-.6.1-.6.1-.6 1 .1 1.6 1.1 1.6 1.1.9 1.6 2.5 1.1 3.1.9.1-.7.4-1.1.7-1.4-2.3-.3-4.7-1.1-4.7-5 0-1.1.4-2 1-2.7-.1-.2-.5-1.3.1-2.7 0 0 .9-.3 2.8 1a9.6 9.6 0 015 0c1.9-1.3 2.8-1 2.8-1 .6 1.4.2 2.5.1 2.7.7.7 1 1.6 1 2.7 0 3.9-2.4 4.7-4.6 5 .4.3.7.9.7 1.8v2.7c0 .3.2.6.7.5A10 10 0 0012 2z" },
  { label: "Instagram", d: "M12 2.2c3.2 0 3.6 0 4.8.1 3.2.1 4.7 1.7 4.9 4.9 0 1.2.1 1.6.1 4.8s0 3.6-.1 4.8c-.2 3.2-1.7 4.7-4.9 4.9-1.2 0-1.6.1-4.8.1s-3.6 0-4.8-.1c-3.2-.2-4.7-1.7-4.9-4.9 0-1.2-.1-1.6-.1-4.8s0-3.6.1-4.8c.2-3.2 1.7-4.7 4.9-4.9 1.2-.1 1.6-.1 4.8-.1zm0 2.4c-3.2 0-3.5 0-4.7.1-2 .1-2.9 1-3 3-.1 1.2-.1 1.5-.1 4.7s0 3.5.1 4.7c.1 2 1 2.9 3 3 1.2.1 1.5.1 4.7.1s3.5 0 4.7-.1c2-.1 2.9-1 3-3 .1-1.2.1-1.5.1-4.7s0-3.5-.1-4.7c-.1-2-1-2.9-3-3-1.2-.1-1.5-.1-4.7-.1zm0 3.3a4.1 4.1 0 110 8.2 4.1 4.1 0 010-8.2zm0 6.8a2.7 2.7 0 100-5.4 2.7 2.7 0 000 5.4zm4.3-6.9a1 1 0 110-1.9 1 1 0 010 1.9z" },
  { label: "YouTube", d: "M23 7.4a2.8 2.8 0 00-2-2C19.2 5 12 5 12 5s-7.2 0-9 .4a2.8 2.8 0 00-2 2A29 29 0 00.6 12 29 29 0 001 16.6a2.8 2.8 0 002 2c1.8.4 9 .4 9 .4s7.2 0 9-.4a2.8 2.8 0 002-2 29 29 0 00.4-4.6 29 29 0 00-.4-4.6zM9.8 15.4V8.6l6 3.4-6 3.4z" },
];

export const Footer = () => {
  const year = new Date().getFullYear();
  return (
    <footer className="mt-20 bg-green-500">
      <div className="container mx-auto max-w-7xl px-4 lg:px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-10">
          <div className="md:col-span-4 lg:col-span-3">
            <a href="/" className="flex items-center">
              <img
                src="/images/landing/image-1@2x.png"
                alt="BooksVille logo"
                className="w-10 h-10 mr-2"
              />
              <span className="font-semibold text-lg">
                <span className="text-black">Books</span>
                <span className="text-white">Ville</span>
              </span>
            </a>
            <p className="text-gray-100 text-sm leading-6 mt-4 max-w-xs">
              Access your personal bookstore online.
            </p>
          </div>

          <div className="md:col-span-8 lg:col-span-9 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-6 md:gap-8">
            {columns.map((col) => (
              <div key={col.title}>
                <div className="text-black text-sm font-semibold mb-4">{col.title}</div>
                <ul className="space-y-2.5">
                  {col.links.map((link) => (
                    <li key={link}>
                      <a
                        href="#"
                        className="text-gray-100 hover:text-white text-sm transition focus:outline-none focus:ring-2 focus:ring-white/50 rounded"
                      >
                        {link}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="bg-gray-900">
        <div className="container mx-auto max-w-7xl px-4 lg:px-6 py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="text-gray-400 text-sm text-center sm:text-left">
            © {year} Booksville. All rights reserved.
          </div>
          <div className="flex items-center gap-4">
            {socialIcons.map((icon) => (
              <a
                key={icon.label}
                href="#"
                aria-label={icon.label}
                className="text-gray-400 hover:text-white transition focus:outline-none focus:ring-2 focus:ring-white/50 rounded"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path d={icon.d} />
                </svg>
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};
