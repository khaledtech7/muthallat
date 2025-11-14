import { Card } from "./ui/card";
import { Phone, Instagram, MapPin } from "lucide-react";

export const Contact = () => {
  // تعريف الروابط كمتغيرات لتسهيل التعديل مستقبلاً
  const contactInfo = {
    phone: "+966 53 698 6956",
    whatsapp: "https://wa.me/966536986956",
    instagram: "https://www.instagram.com/mdltswtr634?utm_source=qr&igsh=a3c1MXhtMWZzNGgz",
    location: "https://www.google.com/maps/place/24%C2%B046'05.2%22N+46%C2%B049'34.5%22E/@24.768111,46.8284335,17z/data=!3m1!4b1!4m4!3m3!8m2!3d24.768111!4d46.8262448?hl=ar&entry=ttu&g_ep=EgoyMDI1MTEwNC4xIKXMDSoASAFQAw%3D%3D",
    address: "الموقع على الخريطة"
  };

  // أيقونة واتساب مكتملة SVG
  const WhatsAppIcon = () => (
    <svg 
      className="w-7 h-7 md:w-8 md:h-8 text-primary-foreground" 
      viewBox="0 0 24 24" 
      fill="currentColor"
    >
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893-.001-3.189-1.248-6.189-3.515-8.452"/>
    </svg>
  );

  return (
    <section id="contact" className="py-24 bg-muted/30">
      <div className="container mx-auto px-4">
        {/* عنوان القسم */}
        <div className="text-center mb-16 animate-fade-in-up">
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold text-primary mb-4">
            اتصل بنا
          </h1>
          <p className="text-xl text-foreground/80 max-w-2xl mx-auto leading-relaxed">
            نحن هنا لخدمتكم على مدار الساعة تواصل معنا الان
          </p>
        </div>

        {/* أيقونات الاتصال - صف واحد بدون خلفية */}
        <div className="flex justify-between items-center gap-3 md:gap-4">
          
          {/* الهاتف */}
          <div className="flex-1">
            <a 
              href={`tel:${contactInfo.phone.replace(/\s/g, '')}`} 
              className="flex flex-col items-center cursor-pointer w-full"
            >
              <div className="w-14 h-14 md:w-16 md:h-16 rounded-full bg-primary flex items-center justify-center shadow-lg hover:bg-primary-hover transition-all duration-300 hover:scale-110">
                <Phone className="w-7 h-7 md:w-8 md:h-8 text-primary-foreground" />
              </div>
            </a>
          </div>

          {/* واتساب */}
          <div className="flex-1">
            <a 
              href={contactInfo.whatsapp} 
              target="_blank" 
              rel="noopener noreferrer"
              className="flex flex-col items-center cursor-pointer w-full"
            >
              <div className="w-14 h-14 md:w-16 md:h-16 rounded-full bg-primary flex items-center justify-center shadow-lg hover:bg-primary-hover transition-all duration-300 hover:scale-110">
                <WhatsAppIcon />
              </div>
            </a>
          </div>

          {/* انستقرام */}
          <div className="flex-1">
            <a 
              href={contactInfo.instagram} 
              target="_blank" 
              rel="noopener noreferrer"
              className="flex flex-col items-center cursor-pointer w-full"
            >
              <div className="w-14 h-14 md:w-16 md:h-16 rounded-full bg-gradient-to-tr from-secondary via-primary to-accent flex items-center justify-center shadow-lg hover:opacity-90 transition-all duration-300 hover:scale-110">
                <Instagram className="w-7 h-7 md:w-8 md:h-8 text-primary-foreground" />
              </div>
            </a>
          </div>

          {/* الموقع */}
          <div className="flex-1">
            <a 
              href={contactInfo.location} 
              target="_blank" 
              rel="noopener noreferrer"
              className="flex flex-col items-center cursor-pointer w-full"
            >
              <div className="w-14 h-14 md:w-16 md:h-16 rounded-full bg-accent flex items-center justify-center shadow-lg hover:bg-accent/80 transition-all duration-300 hover:scale-110">
                <MapPin className="w-7 h-7 md:w-8 md:h-8 text-accent-foreground" />
              </div>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};