import { Phone, Instagram, MessageCircle } from "lucide-react";
import { Link } from 'react-router-dom';

export const Footer = () => {
  const currentYear = new Date().getFullYear();

  // تعريف الروابط كمتغيرات
  const contactLinks = {
    phone: "tel:0536986956",
    whatsapp: "https://wa.me/966536986956",
    instagram: "https://www.instagram.com/mdltswtr634?utm_source=qr&igsh=a3c1MXhtMWZzNGgz"
  };

  return (
    <footer className="gradient-hero text-primary-foreground py-16 shadow-2xl">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          <div className="animate-fade-in-up">
            <h3 className="text-2xl md:text-3xl font-black mb-6 text-shadow" style={{ color: '#d1a347' }}>
            مقاول مظلات وسندويش بانل            </h3>
            <p className="leading-relaxed text-lg" style={{ color: '#d1a347' }}>
              نقدم خدمات احترافية في تركيب هناجر ومستودعات ومظلات وسواتر وبرجولات بالرياض بأعلى جودة وأفضل الأسعار
            </p>
          </div>

          <div className="animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
            <h4 className="text-xl md:text-2xl font-bold mb-6 text-shadow" style={{ color: '#d1a347' }}>
              خدماتنا
            </h4>
            <ul className="space-y-3 text-lg">
              <li>
                <Link 
                  to="/warehouses-detail" 
                  className="hover:text-secondary transition-colors cursor-pointer"
                  style={{ color: '#d1a347' }}
                >
                  هناجر ومستودعات
                </Link>
              </li>
              <li>
                <Link 
                  to="/canopies-detail" 
                  className="hover:text-secondary transition-colors cursor-pointer"
                  style={{ color: '#d1a347' }}
                >
                  مظلات سيارات
                </Link>
              </li>
              <li>
                <Link 
                  to="/shutters-detail" 
                  className="hover:text-secondary transition-colors cursor-pointer"
                  style={{ color: '#d1a347' }}
                >
                  سواتر
                </Link>
              </li>
              <li>
                <Link 
                  to="/sandwich-panel-detail" 
                  className="hover:text-secondary transition-colors cursor-pointer"
                  style={{ color: '#d1a347' }}
                >
                  ساندوتش بانل
                </Link>
              </li>
              <li>
                <Link 
                  to="/fencing-detail" 
                  className="hover:text-secondary transition-colors cursor-pointer"
                  style={{ color: '#d1a347' }}
                >
                  تحويش أراضي
                </Link>
              </li>
              <li>
                <Link 
                  to="/woodcladding-detail" 
                  className="hover:text-secondary transition-colors cursor-pointer"
                  style={{ color: '#d1a347' }}
                >
                  برجولات وتلبيسات خشبية
                </Link>
              </li>
            </ul>
          </div>

          <div className="animate-fade-in-up" style={{ animationDelay: '0.4s' }}>
            <h4 className="text-xl md:text-2xl font-bold mb-6 text-shadow" style={{ color: '#d1a347' }}>
              تواصل معنا
            </h4>
            <div className="space-y-4">
              {/* الهاتف */}
              <a 
                href={contactLinks.phone}
                className="flex items-center gap-3 transition-all duration-300 hover:translate-x-2 group"
                style={{ color: '#d1a347' }}
              >
                <div className="w-10 h-10 rounded-xl bg-primary-foreground/10 backdrop-blur-sm flex items-center justify-center group-hover:bg-primary-foreground/20 transition-colors cursor-pointer">
                  <Phone className="w-5 h-5" style={{ color: '#d1a347' }} />
                </div>
                  <span className="font-bold text-lg">0536986956</span>
              </a>

              {/* واتساب */}
              <a 
                href={contactLinks.whatsapp}
                target="_blank" 
                rel="noopener noreferrer"
                className="flex items-center gap-3 transition-all duration-300 hover:translate-x-2 group"
                style={{ color: '#d1a347' }}
              >
                <div className="w-10 h-10 rounded-xl bg-primary-foreground/10 backdrop-blur-sm flex items-center justify-center group-hover:bg-primary-foreground/20 transition-colors cursor-pointer">
                  <MessageCircle className="w-5 h-5" style={{ color: '#d1a347' }} />
                </div>
                <span className="text-lg">واتس آب</span>
              </a>

              {/* انستقرام */}
              <a 
                href={contactLinks.instagram}
                target="_blank" 
                rel="noopener noreferrer"
                className="flex items-center gap-3 transition-all duration-300 hover:translate-x-2 group"
                style={{ color: '#d1a347' }}
              >
                <div className="w-10 h-10 rounded-xl bg-primary-foreground/10 backdrop-blur-sm flex items-center justify-center group-hover:bg-primary-foreground/20 transition-colors cursor-pointer">
                  <Instagram className="w-5 h-5" style={{ color: '#d1a347' }} />
                </div>
                <span className="text-lg">انستقرام</span>
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-primary-foreground/20 pt-8 text-center animate-fade-in" style={{ animationDelay: '0.6s' }}>
          <div className="text-center text-lg font-medium" style={{ color: '#d1a347' }}>
            © {currentYear} جميع الحقوق محفوظة | 
            <a 
              href="https://wa.me/967775020427?text=مرحباً%20خالد،%20أرغب%20في%20الاستفسار%20عن%20خدماتكم" 
              target="_blank" 
              rel="noopener noreferrer"
              className="mx-2 hover:text-primary transition-colors duration-300 font-bold text-xl"
              style={{ color: '#d1a347' }}
            >
              Khaled Maresh
            </a>
            | 
            <a 
              href="https://wa.me/966551308190?text=مرحباً%20حبيب،%20أرغب%20في%20الاستفسار%20عن%20خدماتكم" 
              target="_blank" 
              rel="noopener noreferrer"
              className="mx-2 hover:text-primary transition-colors duration-300 font-bold text-xl"
              style={{ color: '#d1a347' }}
            >
                Habeb Aloraigi
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};