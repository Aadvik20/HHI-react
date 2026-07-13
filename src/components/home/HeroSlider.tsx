import * as React from "react";
import Autoplay from "embla-carousel-autoplay";

import {
  Carousel,
  CarouselContent,
  CarouselItem,
} from "@/components/ui/carousel";

import { ChevronLeft, ChevronRight } from "lucide-react";

const slides = [
  // {
  //   // tag: "Excellence in Training",
  //   // title: "Building Future Leaders Through Innovation",
  //   // description:
  //     // "Empowering professionals with world-class training, research and technical excellence since inception.",
  //   image:
  //     "/gallery/slider2.jpg",
  //   // primaryBtn: "Explore Programs",
  //   // secondaryBtn: "Download Brochure",
  // },

  {
    image: "/gallery/slider6.jpg"
  },
  {
    image: "/gallery/slider7.jpg"
  },
  // {
  //   image: "/gallery/slider5.jpg"
  // },
  {
    image: "/gallery/slider4.jpg"
  },
  {
    image: "/gallery/gallery.jpg"
  },
  {
    image:
      "/gallery/HHI_Building.jpg",
  },
  {
    image:
      "/gallery/slider1.jpg",
  },

];

export default function HeroSlider() {
  const [api, setApi] = React.useState<any>(null);
  const [current, setCurrent] = React.useState(0);

  const plugin = React.useRef(
    Autoplay({
      delay: 5000,
      stopOnInteraction: false,
    })
  );

  React.useEffect(() => {
    if (!api) return;

    setCurrent(api.selectedScrollSnap());

    api.on("select", () => {
      setCurrent(api.selectedScrollSnap());
    });
  }, [api]);

  return (
    <section className="relative overflow-hidden">
      <Carousel
        setApi={setApi}
        plugins={[plugin.current]}
        opts={{ loop: true }}
        className="w-full"
      >
        <CarouselContent>
          {slides.map((slide, index) => (
            <CarouselItem key={index}>
              <div className="relative w-full overflow-hidden lg:h-[calc(100vh-235px)]">
                <img
                  src={slide.image}
                  alt=""
                  className="w-full h-auto lg:absolute lg:inset-0 lg:w-full lg:h-full lg:object-cover"
                />

                <div className="relative z-10 lg:flex lg:h-full lg:items-center">
                  <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                    {/* Content */}
                  </div>
                </div>
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>

        <button
          onClick={() => api?.scrollPrev()}
          className="absolute left-4 top-1/2 z-20 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-white/15 text-white backdrop-blur hover:bg-white/25"
        >
          <ChevronLeft />
        </button>

        <button
          onClick={() => api?.scrollNext()}
          className="absolute right-4 top-1/2 z-20 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-white/15 text-white backdrop-blur hover:bg-white/25"
        >
          <ChevronRight />
        </button>

        <div className="absolute bottom-8 left-1/2 z-20 flex -translate-x-1/2 gap-3">
          {slides.map((_, index) => (
            <button
              key={index}
              onClick={() => api?.scrollTo(index)}
              className={`h-3 rounded-full transition-all ${current === index
                ? "w-10 bg-[#f0a500]"
                : "w-3 bg-white/50"
                }`}
            />
          ))}
        </div>

        <div className="absolute bottom-0 left-0 h-1 w-full bg-white/10">
          <div
            key={current}
            className="h-full bg-[#f0a500] animate-[progress_5s_linear]"
          />
        </div>
      </Carousel>
    </section>
  );
}