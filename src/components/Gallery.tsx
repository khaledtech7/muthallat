import React from 'react';
import { Card } from "./ui/card";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
  type CarouselApi,
} from "@/components/ui/carousel";
import Autoplay from "embla-carousel-autoplay";
import { cn } from "@/lib/utils";
import { Play, Pause } from "lucide-react";
import { Button } from "./ui/button";

const galleryImages = [
  { src: "/Gallery1/1.webp", alt: "صورة من معرض أعمالنا 1" },
  { src: "/Gallery1/2.webp", alt: "صورة من معرض أعمالنا 2" },
  { src: "/Gallery1/3.webp", alt: "صورة من معرض أعمالنا 3" },
  { src: "/Gallery1/4.webp", alt: "صورة من معرض أعمالنا 4" },
  { src: "/Gallery1/5.webp", alt: "صورة من معرض أعمالنا 5" },
  { src: "/Gallery1/6.webp", alt: "صورة من معرض أعمالنا 6" },
  { src: "/Gallery1/7.webp", alt: "صورة من معرض أعمالنا 7" },
  { src: "/Gallery1/8.webp", alt: "صورة من معرض أعمالنا 8" },
  { src: "/Gallery1/9.webp", alt: "صورة من معرض أعمالنا 9" },
  { src: "/Gallery1/10.webp", alt: "صورة من معرض أعمالنا 10" },
  { src: "/Gallery1/11.webp", alt: "صورة من معرض أعمالنا 11" },
  { src: "/Gallery1/12.webp", alt: "صورة من معرض أعمالنا 12" },
];

export const Gallery = () => {
  const [api, setApi] = React.useState<CarouselApi>();
  const [current, setCurrent] = React.useState(0);
  const [isPlaying, setIsPlaying] = React.useState(true);
  
  const plugin = React.useRef(
    Autoplay({ delay: 4000, stopOnInteraction: false, stopOnMouseEnter: false })
  );

  React.useEffect(() => {
    if (!api) return;

    const updateCurrent = () => {
      requestAnimationFrame(() => {
        setCurrent(api.selectedScrollSnap());
      });
    };

    updateCurrent();

    api.on("select", updateCurrent);

    return () => {
      api.off("select", updateCurrent);
    };
  }, [api]);

  const toggleAutoplay = () => {
    if (!plugin.current) return;
    
    if (isPlaying) {
      plugin.current.stop();
      setIsPlaying(false);
    } else {
      plugin.current.reset();
      plugin.current.play();
      setIsPlaying(true);
    }
  };

  return (
    <section id="gallery" className="py-12 sm:py-16 md:py-20 lg:py-24 bg-gradient-to-b from-background to-background/95 font-amiri overflow-hidden">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12 sm:mb-16 md:mb-20 animate-fade-in-up">
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold text-primary mb-4 sm:mb-6">
            اعمالنا بالصور 
          </h2>
          <p className="text-base sm:text-lg md:text-xl text-muted-foreground/95 max-w-3xl mx-auto leading-relaxed px-4">
            نحن مؤسسة مقاولات متخصصة في <strong className="text-foreground font-semibold">تنفيذ أعمال الهناجر، المستودعات، المظلات، السواتر، برجولات وجلسات خشبية  </strong> في الرياض . نمتلك خبرة طويلة وفريق عمل محترف، يضم مهندسين وفنيين مهرة يقدمون أفضل الحلول الإنشائية باستخدام <strong className="text-foreground font-semibold">خامات عالية الجودة وتقنيات حديثة</strong>.
          </p>
        </div>

        <div className="max-w-7xl mx-auto relative">
          <Carousel
            setApi={setApi}
            plugins={[plugin.current]}
            opts={{ 
              direction: 'rtl', 
              align: 'center',
              loop: true,
              skipSnaps: false,
              duration: 25,
            }}
            className="w-full"
          >
            <CarouselContent className="-ml-2 md:-ml-4">
              {galleryImages.map((image, index) => (
                <CarouselItem 
                  key={index} 
                  className="pl-2 md:pl-4 basis-full sm:basis-4/5 md:basis-3/4 lg:basis-2/3"
                >
                  <div className="p-1">
                    <Card 
                      className="group overflow-hidden cursor-pointer border-none shadow-2xl rounded-2xl transition-all duration-500 bg-white/60 backdrop-blur-md hover:bg-white/80 hover:scale-[1.02] hover:shadow-3xl"
                      onClick={() => api?.scrollTo(index)}
                    >
                      <div className="flex flex-col md:flex-row items-center gap-4 p-6">
                        {/* صورة المعرض */}
                        <div className="relative w-full md:w-1/2 aspect-[4/3] overflow-hidden rounded-xl">
                          <img
                            src={image.src}
                            alt={image.alt}
                            loading="eager"
                            className={cn(
                              "w-full h-full object-cover transition-all duration-700",
                              current === index 
                                ? "scale-100 brightness-100" 
                                : "scale-95 brightness-90",
                              "group-hover:scale-110 group-hover:brightness-110"
                            )}
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent opacity-60 group-hover:opacity-40 transition-opacity duration-500"></div>
                          
                          {/* رقم الصورة */}
                          <div 
                            className={cn(
                              "absolute top-3 right-3 backdrop-blur-sm px-4 py-2 rounded-full text-lg font-bold shadow-lg transition-all duration-300",
                              current === index ? "scale-110" : "scale-100"
                            )}
                            style={{ backgroundColor: '#d1a347', color: '#fff' }}
                          >
                            {index + 1}
                          </div>
                        </div>
                        
                        {/* محتوى النص */}
                        <div className="w-full md:w-1/2 text-center md:text-right p-4">
                          <h3 
                            className="text-2xl sm:text-3xl md:text-4xl font-bold mb-3"
                            style={{ color: '#d1a347' }}
                          >
                            {image.alt}
                          </h3>
                          <p 
                            className="text-base sm:text-lg leading-relaxed"
                            style={{ color: '#d1a347' }}
                          >
                            مشاريع عالية الجودة تم تنفيذها بأفضل المعايير وأحدث التقنيات
                          </p>
                        </div>
                      </div>
                    </Card>
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious className="hidden sm:flex left-2 md:left-4 lg:-left-12 h-10 w-10 md:h-12 md:w-12 border-2 hover:scale-110 transition-transform bg-white/90 hover:bg-white backdrop-blur-sm shadow-lg" style={{ borderColor: '#d1a347' }} />
            <CarouselNext className="hidden sm:flex right-2 md:right-4 lg:-right-12 h-10 w-10 md:h-12 md:w-12 border-2 hover:scale-110 transition-transform bg-white/90 hover:bg-white backdrop-blur-sm shadow-lg" style={{ borderColor: '#d1a347' }} />
          </Carousel>
          
          {/* أزرار التحكم والمؤشرات */}
          <div className="flex flex-col items-center gap-4 mt-6 sm:mt-8">
            {/* زر التشغيل/الإيقاف */}
            <Button
              onClick={toggleAutoplay}
              variant="outline"
              size="sm"
              className="gap-2 bg-white/90 backdrop-blur-sm hover:bg-white shadow-lg border-2 transition-all duration-300"
              style={{ borderColor: '#d1a347', color: '#d1a347' }}
            >
              {isPlaying ? (
                <>
                  <Pause className="h-4 w-4" />
                  <span>إيقاف العرض التلقائي</span>
                </>
              ) : (
                <>
                  <Play className="h-4 w-4" />
                  <span>تشغيل العرض التلقائي</span>
                </>
              )}
            </Button>
            
            {/* مؤشرات الصور */}
            <div className="flex justify-center gap-2">
              {galleryImages.map((_, index) => (
                <button
                  key={index}
                  onClick={() => api?.scrollTo(index)}
                  className={cn(
                    "h-2 rounded-full transition-all duration-500 relative",
                    current === index 
                      ? "w-10 shadow-lg" 
                      : "w-2 hover:w-4"
                  )}
                  style={{ 
                    backgroundColor: current === index ? '#d1a347' : 'rgba(209, 163, 71, 0.3)',
                  }}
                  aria-label={`الانتقال إلى الصورة ${index + 1}`}
                >
                  {current === index && (
                    <div className="absolute inset-0 rounded-full animate-pulse" style={{ backgroundColor: 'rgba(209, 163, 71, 0.3)' }}></div>
                  )}
                </button>
              ))}
            </div>
            
            {/* عداد الصور */}
            <div className="text-sm font-medium" style={{ color: '#d1a347' }}>
              الصورة {current + 1} من {galleryImages.length}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};