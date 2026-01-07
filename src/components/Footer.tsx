import { Send, Heart, MessageCircle } from "lucide-react";

const Footer = () => {
  return (
    <footer className="py-8 border-t border-border/50">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          {/* Logo and tagline */}
          <div className="text-center md:text-right">
            <h3 className="text-2xl font-bold text-gradient mb-1">
              Shiftaty – شفتاتي
            </h3>
            <p className="text-muted-foreground text-sm">
              مساعدك الشخصي لإدارة الشفتات
            </p>
          </div>

          {/* Links */}
          <div className="flex items-center gap-6">
            <a
              href="https://t.me/shiftaty"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors"
            >
              <Send className="w-5 h-5" />
              <span>Telegram</span>
            </a>
            <a
              href="https://t.me/M7MED1573"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors"
            >
              <MessageCircle className="w-5 h-5" />
              <span>تواصل معي</span>
            </a>
          </div>
        </div>

        {/* Copyright */}
        <div className="mt-8 pt-4 border-t border-border/30 text-center">
          <p className="text-muted-foreground text-sm flex items-center justify-center gap-1">
            صنع بـ
            <Heart className="w-4 h-4 text-destructive fill-destructive" />
            للأطباء © {new Date().getFullYear()} Shiftaty
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
