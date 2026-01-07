import { motion } from "framer-motion";
import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import screenshot1 from "@/assets/screenshot-splash.png";
import screenshot2 from "@/assets/screenshot-2.png";
import screenshot3 from "@/assets/screenshot-3.png";
import screenshot4 from "@/assets/screenshot-4.png";
import screenshot5 from "@/assets/screenshot-5.png";
import screenshot6 from "@/assets/screenshot-6.png";
import screenshot7 from "@/assets/screenshot-7.png";
const screenshots = [
  { src: screenshot1, alt: "الشاشة الرئيسية" },
  { src: screenshot2, alt: "عرض التقويم" },
  { src: screenshot3, alt: "إضافة شفت" },
  { src: screenshot4, alt: "تفاصيل الشفت" },
  { src: screenshot5, alt: "حساب الدخل" },
  { src: screenshot6, alt: "التقارير" },
  { src: screenshot7, alt: "الإعدادات" },
];

const ScreenshotsGallery = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % screenshots.length);
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + screenshots.length) % screenshots.length);
  };

  const getVisibleScreenshots = () => {
    const indices = [];
    for (let i = -1; i <= 1; i++) {
      indices.push((currentIndex + i + screenshots.length) % screenshots.length);
    }
    return indices;
  };

  return (
    <section className="section-padding bg-gradient-to-b from-muted/30 to-background overflow-hidden" id="screenshots">
      <div className="container mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            استعرض <span className="text-gradient">واجهة التطبيق</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            تصميم احترافي يراعي سهولة الاستخدام وراحة الأطباء أثناء العمل
          </p>
        </motion.div>

        {/* Mobile Carousel */}
        <div className="relative max-w-5xl mx-auto">
          {/* Navigation Buttons */}
          <Button
            variant="outline"
            size="icon"
            onClick={prevSlide}
            className="absolute right-0 top-1/2 -translate-y-1/2 z-20 bg-card/80 backdrop-blur-sm shadow-lg hover:bg-card hidden md:flex"
          >
            <ChevronRight className="w-5 h-5" />
          </Button>
          <Button
            variant="outline"
            size="icon"
            onClick={nextSlide}
            className="absolute left-0 top-1/2 -translate-y-1/2 z-20 bg-card/80 backdrop-blur-sm shadow-lg hover:bg-card hidden md:flex"
          >
            <ChevronLeft className="w-5 h-5" />
          </Button>

          {/* Carousel Container */}
          <div className="flex items-center justify-center gap-4 md:gap-8 py-8">
            {getVisibleScreenshots().map((index, position) => {
              const isCenter = position === 1;
              return (
                <motion.div
                  key={index}
                  initial={false}
                  animate={{
                    scale: isCenter ? 1 : 0.8,
                    opacity: isCenter ? 1 : 0.5,
                    zIndex: isCenter ? 10 : 0,
                  }}
                  transition={{ duration: 0.4, ease: "easeOut" }}
                  className={`relative flex-shrink-0 ${isCenter ? "" : "hidden md:block"
                    }`}
                >
                  <div
                    className={`relative rounded-[2rem] overflow-hidden shadow-xl border-4 border-white bg-white ${isCenter ? "w-56 md:w-64" : "w-48 md:w-52"
                      }`}
                  >
                    <img
                      src={screenshots[index].src}
                      alt={screenshots[index].alt}
                      className="w-full h-auto"
                    />
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* Mobile Navigation */}
          <div className="flex justify-center gap-4 md:hidden">
            <Button variant="outline" size="icon" onClick={prevSlide}>
              <ChevronRight className="w-5 h-5" />
            </Button>
            <Button variant="outline" size="icon" onClick={nextSlide}>
              <ChevronLeft className="w-5 h-5" />
            </Button>
          </div>

          {/* Dots Indicator */}
          <div className="flex justify-center gap-2 mt-8">
            {screenshots.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                className={`w-2 h-2 rounded-full transition-all duration-300 ${index === currentIndex
                  ? "bg-primary w-8"
                  : "bg-muted-foreground/30 hover:bg-muted-foreground/50"
                  }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ScreenshotsGallery;
