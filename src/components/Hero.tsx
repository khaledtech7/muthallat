import { Phone, MessageCircle } from "lucide-react";
import { Button } from "./ui/button";

export const Hero = () => {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-background via-background to-muted">
      <div className="container relative z-10 px-4 py-20 lg:py-32">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          {/* Text Column - Right Side */}
          <div className="order-2 lg:order-1 space-y-6 animate-fade-in" style={{ animationDelay: '0.2s' }}>
            <div className="space-y-4">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black leading-tight" style={{ color: '#d1a347' }}>
                مقاول مظلات وسندويش بانل
              </h1>
              
              <p className="text-lg sm:text-xl text-foreground/90 font-amiri leading-relaxed">
                نحن شركه متخصص نقدم تركيب هناجر ومستودعات بالرياض وفق أعلى المعايير الهندسية، بالإضافة إلى مظلات مواقف سيارات، سواتر ليزر، برجولات وجلسات خشبية.
              </p>

              <p className="text-base sm:text-lg text-foreground/80 font-amiri leading-relaxed">
                نمتلك خبرة واسعة في تحويش الأراضي، تركيب ألواح الساندوتش بانل، وتصميم مظلات عصرية للمنازل والمنشآت التجارية، مع ضمان أفضل جودة وأسعار تنافسية.
              </p>
            </div>

            {/* Contact Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <Button 
                size="lg" 
                className="text-lg px-8 py-6 gap-2 font-bold shadow-xl hover:scale-105 transition-all duration-300"
                style={{ backgroundColor: '#d1a347' }}
                asChild
              >
                <a href="tel:0552132619">
                  <Phone className="w-5 h-5" />
                  اطلب الآن: 0552132619
                </a>
              </Button>
              <Button 
                size="lg" 
                variant="outline"
                className="text-lg px-8 py-6 gap-2 font-bold border-2 shadow-xl hover:scale-105 transition-all duration-300"
                style={{ borderColor: '#d1a347', color: '#d1a347' }}
                asChild
              >
                <a href="https://wa.me/966552132619" target="_blank" rel="noopener noreferrer">
                  <MessageCircle className="w-5 h-5" />
                  واتس آب
                </a>
              </Button>
            </div>
          </div>

          {/* Image Column - Left Side */}
          <div className="order-1 lg:order-2 relative animate-scale-in" style={{ animationDelay: '0.4s' }}>
            <div className="relative group">
              {/* 3D Effect Background Layers */}
              <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-secondary/20 rounded-2xl transform rotate-3 scale-105 group-hover:rotate-6 transition-transform duration-500"></div>
              <div className="absolute inset-0 bg-gradient-to-tl from-accent/20 to-primary/20 rounded-2xl transform -rotate-3 scale-105 group-hover:-rotate-6 transition-transform duration-500"></div>
              
              {/* Main Image Container */}
              <div className="relative bg-gradient-to-br from-background to-muted rounded-2xl overflow-hidden shadow-2xl border-4 border-primary/20 transform group-hover:scale-105 transition-all duration-500">
                <img 
                  src="https://images.unsplash.com/photo-1504307651254-35680f356dfd?q=80&w=800"
                  alt="مقاول مظلات وسندويش بانل"
                  className="w-full h-[400px] lg:h-[500px] object-cover transform group-hover:scale-110 transition-transform duration-700"
                  loading="eager"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-background/20 to-transparent"></div>
              </div>

              {/* Floating Decorative Elements */}
              <div className="absolute -top-4 -right-4 w-24 h-24 rounded-full blur-2xl animate-pulse" style={{ backgroundColor: '#d1a347', opacity: 0.3 }}></div>
              <div className="absolute -bottom-4 -left-4 w-32 h-32 rounded-full blur-2xl animate-pulse" style={{ backgroundColor: '#d1a347', opacity: 0.2, animationDelay: '1s' }}></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
