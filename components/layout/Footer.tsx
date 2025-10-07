function Footer() {
  return (
    <footer className="bg-blue-950 px-7 mt-36 pt-20 pb-8 text-center">
      <h3 className="text-xl font-medium pb-6 text-gray-300">
        Subscribe to get our Newsletter
      </h3>
      <div className="flex flex-col lg:flex-row items-center justify-center gap-4 max-w-2xl mx-auto">
        <input
          type="email"
          placeholder="Your Email"
          className="border-2 lg:w-96 w-full outline-0 rounded-full px-5 py-3 border-gray-500 text-base focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
        />
        <button className="px-8 py-3 bg-blue-600 hover:bg-blue-700 rounded-full text-white text-base font-medium transition-colors whitespace-nowrap">
          Subscribe
        </button>
      </div>
      <div className="flex flex-wrap text-gray-400 items-center justify-center gap-4 py-8 text-sm">
        <a href="#careers" className="hover:text-white transition-colors">
          Careers
        </a>
        <div className="h-4 w-px bg-gray-500"></div>
        <a href="#privacy" className="hover:text-white transition-colors">
          Privacy Policy
        </a>
        <div className="h-4 w-px bg-gray-500"></div>
        <a href="#terms" className="hover:text-white transition-colors">
          Terms & Conditions
        </a>
      </div>
    </footer>
  );
}

export default Footer;
