import Header from "@/components/layout/Header";
import { BiWallet } from "react-icons/bi";
import Footer from "@/components/layout/Footer";
import { MdSpeed } from "react-icons/md";
import { GiPresent } from "react-icons/gi";
import { FiCheck, FiArrowRight } from "react-icons/fi";
import { IoWifi, IoTvSharp } from "react-icons/io5";
import { BiPhone } from "react-icons/bi";
import { GiLightBulb } from "react-icons/gi";
import { FaGraduationCap } from "react-icons/fa6";
import Card from "@/components/common/Cards";

function Home() {
  const features = [
    "Instant delivery of airtime & data",
    "24/7 customer support",
    "Secure payment processing",
    "Automated bill payments",
  ];

  const services = [
    { icon: IoWifi, title: "Data Bundles", desc: "All networks available" },
    { icon: BiPhone, title: "Airtime", desc: "Instant recharge" },
    {
      icon: IoTvSharp,
      title: "TV Subscription",
      desc: "DStv, GOtv, Startimes",
    },
    { icon: GiLightBulb, title: "Electricity", desc: "All discos supported" },
    { icon: FaGraduationCap, title: "Exam Pins", desc: "WAEC, NECO, NABTEB" },
  ];

  return (
    <div className="bg-white">
      {/* Hero Section */}
      <div className="bg-gradient-to-br from-blue-50 via-orange-50 to-blue-50 px-7 pb-20">
        <Header />
        <div id="home" className="max-w-7xl mx-auto pt-12 lg:pt-20">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Hero Content */}
            <div className="space-y-8">
              <div className="inline-block">
                <span className="bg-orange/10 text-orange px-4 py-2 rounded-full text-sm font-semibold">
                  #1 VTU Platform in Nigeria 🚀
                </span>
              </div>

              <h1 className="text-4xl lg:text-6xl font-extrabold text-blue-950 leading-tight">
                <span className="text-orange">Quick & Easy</span>
                <br />
                Digital Services
                <br />
                At Your Fingertips
              </h1>

              <p className="text-lg lg:text-xl text-gray-600 leading-relaxed">
                Experience seamless airtime, data, and bill payment services
                with instant delivery, competitive pricing, and 24/7 support.
              </p>

              {/* Features List */}
              <div className="grid grid-cols-2 gap-4">
                {features.map((feature, index) => (
                  <div key={index} className="flex items-center gap-2">
                    <div className="bg-orange rounded-full p-1">
                      <FiCheck className="text-white size-4" />
                    </div>
                    <span className="text-sm text-gray-700">{feature}</span>
                  </div>
                ))}
              </div>

              {/* CTA Buttons */}
              <div className="flex flex-col sm:flex-row gap-4 pt-4">
                <a
                  href="/signup"
                  className="bg-orange hover:bg-orange/90 text-white py-4 px-8 rounded-full font-semibold shadow-lg hover:shadow-xl transition-all flex items-center justify-center gap-2 group"
                >
                  Get Started Free
                  <FiArrowRight className="group-hover:translate-x-1 transition-transform" />
                </a>
                <a
                  href="#services"
                  className="bg-white border-2 border-blue-950 text-blue-950 hover:bg-blue-950 hover:text-white py-4 px-8 rounded-full font-semibold transition-all flex items-center justify-center"
                >
                  Explore Services
                </a>
              </div>

              {/* Trust Indicators */}
              <div className="flex items-center gap-8 pt-6">
                <div>
                  <p className="text-3xl font-bold text-blue-950">50K+</p>
                  <p className="text-sm text-gray-600">Happy Users</p>
                </div>
                <div className="h-12 w-px bg-gray-300"></div>
                <div>
                  <p className="text-3xl font-bold text-blue-950">100K+</p>
                  <p className="text-sm text-gray-600">Transactions</p>
                </div>
                <div className="h-12 w-px bg-gray-300"></div>
                <div>
                  <p className="text-3xl font-bold text-blue-950">24/7</p>
                  <p className="text-sm text-gray-600">Support</p>
                </div>
              </div>
            </div>

            {/* Hero Image/Illustration */}
            <div className="relative lg:block hidden">
              <div className="absolute inset-0 bg-gradient-to-tr from-orange/20 to-blue-950/20 rounded-3xl blur-3xl"></div>
              <div className="relative bg-gradient-to-br from-blue-950 to-blue-900 rounded-3xl p-12 shadow-2xl">
                <div className="space-y-6">
                  {/* Floating Cards */}
                  <div className="bg-white rounded-2xl p-6 shadow-xl transform hover:-translate-y-2 transition-transform">
                    <div className="flex items-center justify-between mb-4">
                      <IoWifi className="size-8 text-orange" />
                      <span className="text-green-500 text-sm font-semibold">
                        ✓ Completed
                      </span>
                    </div>
                    <p className="text-gray-600 text-sm mb-2">Data Purchase</p>
                    <p className="text-2xl font-bold text-blue-950">₦1,500</p>
                    <p className="text-xs text-gray-500 mt-2">
                      5GB • MTN • Instant
                    </p>
                  </div>

                  <div className="bg-white rounded-2xl p-6 shadow-xl transform hover:-translate-y-2 transition-transform">
                    <div className="flex items-center justify-between mb-4">
                      <BiPhone className="size-8 text-orange" />
                      <span className="text-blue-500 text-sm font-semibold">
                        ⏱ Processing
                      </span>
                    </div>
                    <p className="text-gray-600 text-sm mb-2">
                      Airtime Recharge
                    </p>
                    <p className="text-2xl font-bold text-blue-950">₦500</p>
                    <p className="text-xs text-gray-500 mt-2">
                      Airtel • Instant
                    </p>
                  </div>

                  <div className="bg-white rounded-2xl p-6 shadow-xl transform hover:-translate-y-2 transition-transform">
                    <div className="flex items-center justify-between mb-4">
                      <GiLightBulb className="size-8 text-orange" />
                      <span className="text-green-500 text-sm font-semibold">
                        ✓ Completed
                      </span>
                    </div>
                    <p className="text-gray-600 text-sm mb-2">
                      Electricity Bill
                    </p>
                    <p className="text-2xl font-bold text-blue-950">₦5,000</p>
                    <p className="text-xs text-gray-500 mt-2">
                      AEDC • 50 Units
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Quick Services Strip */}
      <div className="bg-blue-950 py-8">
        <div className="max-w-7xl mx-auto px-7">
          <div className="grid grid-cols-2 md:grid-cols-5 gap-6">
            {services.map((service, index) => (
              <a
                key={index}
                href={`#${service.title.toLowerCase()}`}
                className="flex flex-col items-center text-center gap-3 p-4 rounded-xl hover:bg-blue-900 transition-colors group"
              >
                <div className="bg-orange/20 p-4 rounded-full group-hover:bg-orange/30 transition-colors">
                  <service.icon className="size-6 text-orange" />
                </div>
                <div>
                  <p className="text-white font-semibold text-sm">
                    {service.title}
                  </p>
                  <p className="text-gray-400 text-xs">{service.desc}</p>
                </div>
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* Why Choose Us Section */}
      <div
        id="about"
        className="py-24 px-7 bg-gradient-to-b from-white to-blue-50"
      >
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <span className="text-orange font-semibold text-sm uppercase tracking-wider">
              Why Choose Us
            </span>
            <h2 className="font-bold text-4xl lg:text-5xl text-blue-950 mt-4">
              Built For <span className="text-orange">Your Convenience</span>
            </h2>
            <p className="text-gray-600 text-lg mt-4 max-w-2xl mx-auto">
              We combine speed, reliability, and affordability to give you the
              best digital services experience
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-8 lg:gap-12">
            <Card
              title="Affordable Pricing"
              description="Get the best deals on airtime, data, and bill payments without breaking the bank. Enjoy competitive rates and maximum value for your money."
              color="bg-gradient-to-br from-blue-950 to-blue-900"
              icon={BiWallet}
            />
            <Card
              title="Lightning Fast"
              description="Experience instant top-ups and seamless transactions with our secure and efficient platform. No delays, no hassles—just pure speed."
              color="bg-gradient-to-br from-orange to-orange/80"
              icon={MdSpeed}
            />
            <Card
              title="Earn Rewards"
              description="Get rewarded for every transaction! Enjoy cashback, discounts, and special offers as you save more with us. The more you use, the more you save."
              color="bg-gradient-to-br from-blue-950 to-blue-900"
              icon={GiPresent}
            />
          </div>
        </div>
      </div>

      {/* Services Section */}
      <div id="services" className="py-24 px-7 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <span className="text-orange font-semibold text-sm uppercase tracking-wider">
              Our Services
            </span>
            <h2 className="font-bold text-4xl lg:text-5xl text-blue-950 mt-4">
              Everything You Need In{" "}
              <span className="text-orange">One Place</span>
            </h2>
          </div>

          {/* Service 1 - Airtime/Data */}
          <div className="mb-32">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div className="relative group">
                <div className="absolute inset-0 bg-gradient-to-br from-orange/30 to-blue-950/30 rounded-3xl blur-2xl group-hover:blur-3xl transition-all"></div>
                <div className="relative bg-gradient-to-br from-blue-950 to-blue-900 rounded-3xl p-12 shadow-2xl">
                  <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 space-y-6">
                    <div className="flex items-center gap-4">
                      <div className="bg-orange rounded-xl p-4">
                        <IoWifi className="size-12 text-white" />
                      </div>
                      <div>
                        <p className="text-white/80 text-sm">
                          Available Networks
                        </p>
                        <p className="text-white font-bold text-xl">
                          MTN • Airtel • Glo • 9Mobile
                        </p>
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="bg-white/20 rounded-xl p-4">
                        <p className="text-orange font-bold text-2xl">₦280</p>
                        <p className="text-white/80 text-sm">1GB Data</p>
                      </div>
                      <div className="bg-white/20 rounded-xl p-4">
                        <p className="text-orange font-bold text-2xl">₦1,350</p>
                        <p className="text-white/80 text-sm">5GB Data</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="space-y-6">
                <div className="inline-block bg-orange/10 px-4 py-2 rounded-full">
                  <span className="text-orange font-semibold text-sm">
                    Most Popular
                  </span>
                </div>
                <h3 className="font-bold text-4xl lg:text-5xl text-blue-950">
                  Airtime & Data <span className="text-orange">Purchase</span>
                </h3>
                <p className="text-xl text-gray-600 leading-relaxed">
                  Instantly recharge airtime and buy data bundles for all major
                  networks at unbeatable prices. Fast, reliable, and secure.
                </p>
                <ul className="space-y-4">
                  {[
                    "All Nigerian networks supported",
                    "Instant delivery in seconds",
                    "Lowest prices guaranteed",
                    "Auto-delivery to any number",
                  ].map((item, i) => (
                    <li key={i} className="flex items-center gap-3">
                      <div className="bg-orange/20 rounded-full p-1">
                        <FiCheck className="text-orange size-5" />
                      </div>
                      <span className="text-gray-700">{item}</span>
                    </li>
                  ))}
                </ul>
                <a
                  href="/data"
                  className="inline-flex items-center gap-2 bg-orange text-white px-8 py-4 rounded-full font-semibold hover:bg-orange/90 transition-all group"
                >
                  Buy Now
                  <FiArrowRight className="group-hover:translate-x-1 transition-transform" />
                </a>
              </div>
            </div>
          </div>

          {/* Service 2 - TV Subscription */}
          <div className="mb-32">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div className="space-y-6 lg:order-1 order-2">
                <div className="inline-block bg-blue-950/10 px-4 py-2 rounded-full">
                  <span className="text-blue-950 font-semibold text-sm">
                    Entertainment
                  </span>
                </div>
                <h3 className="font-bold text-4xl lg:text-5xl text-blue-950">
                  TV <span className="text-orange">Subscription</span>
                </h3>
                <p className="text-xl text-gray-600 leading-relaxed">
                  Easily renew your DStv, GOtv, and Startimes subscriptions
                  without stress. Never miss your favorite shows again.
                </p>
                <ul className="space-y-4">
                  {[
                    "DStv, GOtv & Startimes supported",
                    "Instant activation",
                    "All packages available",
                    "No hidden charges",
                  ].map((item, i) => (
                    <li key={i} className="flex items-center gap-3">
                      <div className="bg-blue-950/20 rounded-full p-1">
                        <FiCheck className="text-blue-950 size-5" />
                      </div>
                      <span className="text-gray-700">{item}</span>
                    </li>
                  ))}
                </ul>
                <a
                  href="/tv-subs"
                  className="inline-flex items-center gap-2 bg-blue-950 text-white px-8 py-4 rounded-full font-semibold hover:bg-blue-900 transition-all group"
                >
                  Subscribe Now
                  <FiArrowRight className="group-hover:translate-x-1 transition-transform" />
                </a>
              </div>

              <div className="relative group lg:order-2 order-1">
                <div className="absolute inset-0 bg-gradient-to-br from-blue-950/30 to-orange/30 rounded-3xl blur-2xl group-hover:blur-3xl transition-all"></div>
                <div className="relative bg-gradient-to-br from-orange to-orange/80 rounded-3xl p-12 shadow-2xl">
                  <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 space-y-6">
                    <div className="flex items-center gap-4">
                      <div className="bg-white rounded-xl p-4">
                        <IoTvSharp className="size-12 text-orange" />
                      </div>
                      <div>
                        <p className="text-white/80 text-sm">
                          Available Providers
                        </p>
                        <p className="text-white font-bold text-xl">
                          DStv • GOtv • Startimes
                        </p>
                      </div>
                    </div>
                    <div className="space-y-3">
                      {["Premium", "Compact Plus", "Compact", "Basic"].map(
                        (pkg, i) => (
                          <div
                            key={i}
                            className="bg-white/20 rounded-xl p-4 flex justify-between items-center"
                          >
                            <span className="text-white font-semibold">
                              {pkg}
                            </span>
                            <span className="text-white text-sm">
                              Available
                            </span>
                          </div>
                        ),
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Service 3 - Bill Payments */}
          <div>
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div className="relative group">
                <div className="absolute inset-0 bg-gradient-to-br from-blue-950/30 to-orange/30 rounded-3xl blur-2xl group-hover:blur-3xl transition-all"></div>
                <div className="relative bg-gradient-to-br from-blue-950 to-blue-900 rounded-3xl p-12 shadow-2xl">
                  <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 space-y-6">
                    <div className="flex items-center gap-4">
                      <div className="bg-orange rounded-xl p-4">
                        <GiLightBulb className="size-12 text-white" />
                      </div>
                      <div>
                        <p className="text-white/80 text-sm">Pay Your Bills</p>
                        <p className="text-white font-bold text-xl">
                          Electricity • Water • More
                        </p>
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      {["AEDC", "EKEDC", "IKEDC", "PHED"].map((disco, i) => (
                        <div
                          key={i}
                          className="bg-white/20 rounded-xl p-4 text-center"
                        >
                          <p className="text-white font-bold text-sm">
                            {disco}
                          </p>
                          <p className="text-white/60 text-xs mt-1">
                            Supported
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              <div className="space-y-6">
                <div className="inline-block bg-orange/10 px-4 py-2 rounded-full">
                  <span className="text-orange font-semibold text-sm">
                    Essential Services
                  </span>
                </div>
                <h3 className="font-bold text-4xl lg:text-5xl text-blue-950">
                  Bill <span className="text-orange">Payments</span>
                </h3>
                <p className="text-xl text-gray-600 leading-relaxed">
                  Pay your electricity bills, exam pins, and other utility bills
                  conveniently. Fast, secure, and hassle-free.
                </p>
                <ul className="space-y-4">
                  {[
                    "All electricity discos supported",
                    "WAEC, NECO, NABTEB pins",
                    "Instant token delivery",
                    "Payment history tracking",
                  ].map((item, i) => (
                    <li key={i} className="flex items-center gap-3">
                      <div className="bg-orange/20 rounded-full p-1">
                        <FiCheck className="text-orange size-5" />
                      </div>
                      <span className="text-gray-700">{item}</span>
                    </li>
                  ))}
                </ul>
                <a
                  href="/electricity"
                  className="inline-flex items-center gap-2 bg-orange text-white px-8 py-4 rounded-full font-semibold hover:bg-orange/90 transition-all group"
                >
                  Pay Bills
                  <FiArrowRight className="group-hover:translate-x-1 transition-transform" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="bg-gradient-to-br from-blue-950 via-blue-900 to-blue-950 py-24 px-7">
        <div className="max-w-4xl mx-auto text-center space-y-8">
          <h2 className="font-bold text-4xl lg:text-5xl text-white">
            Ready To Get Started?
          </h2>
          <p className="text-xl text-blue-100 max-w-2xl mx-auto">
            Join thousands of satisfied users enjoying seamless digital
            services. Sign up today and get your first transaction bonus!
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
            <a
              href="/signup"
              className="bg-orange hover:bg-orange/90 text-white py-4 px-10 rounded-full font-semibold shadow-xl hover:shadow-2xl transition-all inline-flex items-center justify-center gap-2 group"
            >
              Create Free Account
              <FiArrowRight className="group-hover:translate-x-1 transition-transform" />
            </a>
            <a
              href="/login"
              className="bg-white text-blue-950 hover:bg-blue-50 py-4 px-10 rounded-full font-semibold transition-all inline-flex items-center justify-center"
            >
              Sign In
            </a>
          </div>
          <p className="text-blue-200 text-sm">
            ✨ No credit card required • Free to join • Cancel anytime
          </p>
        </div>
      </div>
    </div>
  );
}

export default Home;
