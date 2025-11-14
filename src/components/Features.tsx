import featuresBg from "@/assets/features-bg-new.jpg";
import warehouseImg from "@/assets/features/warehouse.png";
import canopyImg from "@/assets/features/canopy.png";
import doorImg from "@/assets/features/door.png";
import woodAltImg from "@/assets/features/wood-alternative.png";
import claddingImg from "@/assets/features/cladding.png";
import fenceImg from "@/assets/features/fence.png";
import landFenceImg from "@/assets/features/land-fence.png";
import laserImg from "@/assets/features/laser.png";

const features = [
  {
    image: "/features1/1.webp",
        title: "تصميم وتنفيذ هناجر ومستودعات",
    description: "بأنواعها (صناعية – تجارية – زراعية)"
  },
  {
    image: "/features1/2.webp",
    title: "تركيب مظلات مواقف سيارات",
    description: "(قماش، حديد، ألمنيوم، ساندوتش بانل)"
  },
  {
    image: "/features1/3.webp",
    title: "حدادة أبواب وشبابيك",
    description: "بتصاميم حديثة ومتينة"
  },
  {
    image: "/features1/4.webp",
    title: "تلبيس أبواب بديل الخشب",
    description: "بتشطيبات أنيقة وعزل ممتاز"
  },

  {
    image: "/features1/5.webp",
    title: "برجولات وجلسات خشبية",
    description: "بأشكال متعددة"
  },
  {
    image: "/features1/6.webp",
    title: "سواتر شرائح حديد ومجلفن",
    description: "لحماية الخصوصية بأشكال عصرية"
  },
  {
    image: "/features1/7.webp",
    title: "تحويش أراضي",
    description: "بأسوار خرسانية أو معدنية مع ضمان الجودة"
  },
  {
    image: "/features1/8.webp",
    title: "ساندويش بانل  ",
    description: " قوة وعزل يجمعها الساندويش بانل العصري "
  }
];

export const Features = () => {
  return (
    <section 
      className="relative py-16 md:py-24 overflow-hidden bg-gradient-to-br from-background via-background to-muted"
      style={{
        backgroundImage: `url(${featuresBg})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundAttachment: 'fixed',
        backgroundBlendMode: 'overlay'
      }}
    >
      {/* طبقة تعتيم الخلفية */}
      <div className="absolute inset-0 bg-gradient-to-br from-background/95 via-background/90 to-muted/95"></div>
      
      <div className="container relative z-10 mx-auto px-4">
        <div className="text-center mb-12 md:mb-16 animate-fade-in-up">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-black mb-3" style={{ color: '#d1a347' }}>
            خدماتنا
          </h2>
          <p className="text-lg md:text-xl max-w-2xl mx-auto" style={{ color: '#d1a347' }}>
            نقدم مجموعة شاملة من الخدمات المتخصصة
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {features.map((feature, index) => (
            <div 
              key={index}
              className="group animate-fade-in-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="relative h-full overflow-hidden rounded-2xl bg-gradient-to-br from-muted to-background border-2 border-primary/20 hover:border-primary shadow-xl hover:shadow-2xl transition-all duration-500 hover:scale-105">
                {/* طبقة التأثير */}
                <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                
                {/* المحتوى */}
                <div className="relative p-6 md:p-8 flex flex-col items-center">
                  {/* الصورة */}
                  <div className="mb-6 relative">
                    <div className="absolute inset-0 blur-xl opacity-50 group-hover:opacity-70 transition-opacity duration-500" style={{ backgroundColor: '#d1a347' }}></div>
                    <div className="relative w-20 h-20 md:w-24 md:h-24 rounded-2xl bg-gradient-to-br from-background to-muted border-2 border-primary/30 overflow-hidden group-hover:scale-110 group-hover:rotate-6 transition-all duration-500">
                      <img src={feature.image} alt={feature.title} className="w-full h-full object-cover" />
                    </div>
                  </div>
                  
                  {/* العنوان */}
                  <h3 
                    className="text-lg md:text-xl font-bold text-center mb-3 leading-snug"
                    style={{ color: '#d1a347' }}
                  >
                    {feature.title}
                  </h3>
                  
                  {/* خط فاصل */}
                  <div 
                    className="w-16 h-1 rounded-full mb-4 transition-all duration-500 group-hover:w-24"
                    style={{ backgroundColor: '#d1a347' }}
                  ></div>
                  
                  {/* الوصف */}
                  <p 
                    className="text-sm md:text-base text-center leading-relaxed"
                    style={{ color: '#d1a347' }}
                  >
                    {feature.description}
                  </p>
                </div>
                
                {/* رقم الترتيب */}
                <div 
                  className="absolute top-4 right-4 w-10 h-10 rounded-xl flex items-center justify-center text-base font-bold shadow-lg group-hover:scale-110 transition-transform duration-300"
                  style={{ backgroundColor: '#d1a347', color: 'hsl(var(--background))' }}
                >
                  {index + 1}
                </div>
                
                {/* خط زخرفي سفلي */}
                <div 
                  className="absolute bottom-0 left-0 right-0 h-1 transition-all duration-500 group-hover:h-2"
                  style={{ backgroundColor: '#d1a347' }}
                ></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
