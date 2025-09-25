import React, { useState, useEffect } from "react";
import Header from "./components/Header";
import productsData from "./data/products.json";
import "keen-slider/keen-slider.min.css";
import { useKeenSlider } from "keen-slider/react";

export default function App() {
  const trustMessages = [
    "🚚 Free shipping across India on all orders",
    "🔧 Top-quality, reliable tools and machines",
    "🛡️ 1-Year Warranty on all products",
    "AventorTools — Trusted by Indian professionals"
  ];

  const [index, setIndex] = useState(0);
  const rotatingText = trustMessages[index];

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prevIndex) => (prevIndex + 1) % trustMessages.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const topSelling = productsData.filter(p => p.topSelling);
  const agriculture = productsData.filter(p => p.category === "agriculture");
  const construction = productsData.filter(p => p.category === "construction");
  const electrical = productsData.filter(p => p.category === "electrical");

  const [currentSlide, setCurrentSlide] = useState(0);
  const [loaded, setLoaded] = useState(false);
  const [sliderRef, instanceRef] = useKeenSlider({
    initial: 0,
    slideChanged(slider) {
      setCurrentSlide(slider.track.details.rel);
    },
    created() {
      setLoaded(true);
    },
    loop: true,
  });

  useEffect(() => {
    let interval;
    const slider = instanceRef.current;

    if (slider) {
      interval = setInterval(() => {
        if (!slider.animating) {
          slider.next();
        }
      }, 3000);
    }

    return () => {
      if (interval) clearInterval(interval);
    };
  }, [loaded]);

  return (
    <>
      <Header />

      <div
        className="bg-yellow-200 text-center py-3 text-sm md:text-base font-semibold text-black border-b border-black tracking-wide"
        style={{ fontFamily: "'Inter', sans-serif" }}
      >
        {rotatingText}
      </div>

      <section className="px-4 py-6 bg-white">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-2">
  <h2
    className="text-5xl md:text-6xl uppercase text-black tracking-tight mb-2 md:mb-0"
    style={{ fontFamily: "'Bebas Neue', sans-serif", letterSpacing: "0.02em" }}
  >
    Top Selling
  </h2>
  <span className="text-xs md:text-sm font-bold text-gray-800 uppercase tracking-widest">
  </span>
</div>

        <div className="w-full h-[2px] bg-yellow-400 opacity-60 rounded mb-4"></div>


        <div ref={sliderRef} className="keen-slider">
          {topSelling.map((item, idx) => (
            <div
              key={item.id}
              className="keen-slider__slide min-w-[180px] bg-white border border-black/20 p-3 flex flex-col shadow-sm hover:shadow-md hover:border-yellow-500 transition-all duration-300 rounded">
              <span className="absolute top-2 left-2 bg-black text-yellow-400 text-[10px] font-semibold px-2 py-0.5 uppercase tracking-wide rounded" ></span>

  <img
    src={item.img}
    alt={item.name}
    className="h-24 object-contain mb-2 border-b border-black/10 pb-2"
  />

  <div className="font-sans">
    <h3 className="text-xs font-bold uppercase text-black tracking-tight mb-1">
      {item.name}
    </h3>
    <span className="text-base font-extrabold text-red-600">₹{item.price}</span>
    <span className="text-[10px] text-gray-500 uppercase tracking-wider mt-1 block">
      #{item.category}
    </span>
               </div>
           </div>
    ))}
            </div>
            
        {loaded && (
          <div className="flex justify-center mt-4 gap-2">
            {topSelling.map((_, idx) => (
              <button
                key={idx}
                onClick={() => instanceRef.current?.moveToIdx(idx)}
                className={`w-2.5 h-2.5 rounded-full ${
                  currentSlide === idx ? "bg-yellow-600" : "bg-gray-300"
                }`}
              ></button>
            ))}
          </div>
        )}
      </section>

      {/* Agriculture Tools */}
      <section className="px-4 py-6 bg-white">
        <div className="flex items-center justify-between mb-4 border-b-4 border-black pb-2">
          <h2 className="text-2xl md:text-3xl font-black tracking-wide uppercase text-green-700" style={{ fontFamily: "'Bebas Neue', sans-serif" }}>
            Agriculture Tools
          </h2>
          <span className="text-sm font-bold text-yellow-600 uppercase"></span>
        </div>

        <div className="flex gap-4 overflow-x-auto no-scrollbar">
          {agriculture.map((item) => (
            <div key={item.id} className="min-w-[220px] bg-white border-2 border-black p-4 flex flex-col shadow-md">
              <img src={item.img} alt={item.name} className="h-32 object-contain mb-3 border-b-2 border-black pb-2" />
              <span className="text-md font-black tracking-wide text-black uppercase">{item.name}</span>
              <span className="text-lg font-black text-red-600 mt-1">₹{item.price}</span>
              <span className="mt-2 text-xs text-gray-600 uppercase tracking-wide">#Agricultural</span>
            </div>
          ))}
        </div>
      </section>

      {/* Construction Tools */}
      <section className="px-4 py-6 bg-white">
        <div className="flex items-center justify-between mb-4 border-b-4 border-black pb-2">
          <h2 className="text-2xl md:text-3xl font-black tracking-wide uppercase text-gray-800" style={{ fontFamily: "'Bebas Neue', sans-serif" }}>
            Construction Tools
          </h2>
          <span className="text-sm font-bold text-yellow-600 uppercase">Built to Last</span>
        </div>

        <div className="flex gap-4 overflow-x-auto no-scrollbar">
          {construction.map((item) => (
            <div key={item.id} className="min-w-[220px] bg-white border-2 border-black p-4 flex flex-col shadow-md">
              <img src={item.img} alt={item.name} className="h-32 object-contain mb-3 border-b-2 border-black pb-2" />
              <span className="text-md font-black tracking-wide text-black uppercase">{item.name}</span>
              <span className="text-lg font-black text-red-600 mt-1">₹{item.price}</span>
              <span className="mt-2 text-xs text-gray-600 uppercase tracking-wide">#Construction</span>
            </div>
          ))}
        </div>
      </section>

      {/* Electrical Tools */}
      <section className="px-4 py-6 bg-white">
        <div className="flex items-center justify-between mb-4 border-b-4 border-black pb-2">
          <h2 className="text-2xl md:text-3xl font-black tracking-wide uppercase text-blue-700" style={{ fontFamily: "'Bebas Neue', sans-serif" }}>
            Electrical Tools
          </h2>
          <span className="text-sm font-bold text-yellow-600 uppercase">High Power Picks</span>
        </div>

        <div className="flex gap-4 overflow-x-auto no-scrollbar">
          {electrical.map((item) => (
            <div key={item.id} className="min-w-[220px] bg-white border-2 border-black p-4 flex flex-col shadow-md">
              <img src={item.img} alt={item.name} className="h-32 object-contain mb-3 border-b-2 border-black pb-2" />
              <span className="text-md font-black tracking-wide text-black uppercase">{item.name}</span>
              <span className="text-lg font-black text-red-600 mt-1">₹{item.price}</span>
              <span className="mt-2 text-xs text-gray-600 uppercase tracking-wide">#Electrical</span>
            </div>
          ))}
        </div>
      </section>
        {/* Inquiry Section */}
      <section className="px-4 py-6 bg-yellow-50 border-t-4 border-black">
        <div className="max-w-5xl mx-auto flex flex-col md:flex-row items-start justify-between gap-6">
          <div className="md:w-1/2">
            <h2 className="text-xl font-black text-black uppercase tracking-wide">Need Help?</h2>
            <p className="text-sm text-gray-700 mt-2">Have a question about a product or bulk order? Drop us a quick message — we usually reply within a few hours.</p>
          </div>
          <form className="md:w-1/2 w-full space-y-2 text-sm">
            <div className="flex gap-2">
              <input type="text" placeholder="Name" className="w-1/2 px-3 py-1 border border-black focus:outline-none focus:border-yellow-600" />
              <input type="tel" placeholder="Phone" className="w-1/2 px-3 py-1 border border-black focus:outline-none focus:border-yellow-600" />
            </div>
            <input type="text" placeholder="Product or Query" className="w-full px-3 py-1 border border-black focus:outline-none focus:border-yellow-600" />
            <textarea rows="2" placeholder="Message..." className="w-full px-3 py-1 border border-black focus:outline-none focus:border-yellow-600"></textarea>
            <button type="submit" className="w-full bg-black text-yellow-400 font-bold py-2 hover:bg-yellow-600 hover:text-black transition duration-300 text-sm">Send Inquiry</button>
          </form>
        </div>
      </section>

      {/* Trust Badges */}
      <section className="bg-white px-2 py-4 border-t border-b border-gray-200">
        <div className="max-w-5xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          <div className="flex flex-col items-center">
            <img src="https://cdn-icons-png.flaticon.com/512/2906/2906277.png" alt="Farmer Friendly" className="w-5 h-5 mb-1" />
            <p className="text-xs text-gray-700">Farmer-Friendly Tools You Can Trust</p>
          </div>
          <div className="flex flex-col items-center">
            <img src="https://cdn-icons-png.flaticon.com/512/633/633611.png" alt="Secure Payment" className="w-5 h-5 mb-1" />
            <p className="text-xs text-gray-700">Secure Payment Gateway</p>
          </div>
          <div className="flex flex-col items-center">
            <img src="https://cdn-icons-png.flaticon.com/512/891/891462.png" alt="Warranty" className="w-5 h-5 mb-1" />
            <p className="text-xs text-gray-700">1-Year Warranty on top products</p>
          </div>
          <div className="flex flex-col items-center">
            <img src="https://cdn-icons-png.flaticon.com/512/929/929416.png" alt="Trust Support" className="w-5 h-5 mb-1" />
            <p className="text-xs text-gray-700">Direct Support From Aventor</p>
          </div>
        </div>
      </section>
    </>
  );
}
