import { motion } from "framer-motion";
import { Download, Send, Smartphone, Info } from "lucide-react";
import { Button } from "@/components/ui/button";

const DownloadSection = () => {
  return (
    <section className="section-padding relative overflow-hidden" id="download">
      {/* Background */}
      <div className="absolute inset-0 gradient-hero opacity-5" />
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary/10 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-secondary/10 rounded-full blur-3xl" />

      <div className="container mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-2xl mx-auto"
        >
          {/* Icon */}
          <motion.div
            initial={{ scale: 0 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
            className="w-20 h-20 mx-auto mb-6 gradient-primary rounded-3xl flex items-center justify-center shadow-lg shadow-primary/25"
          >
            <Smartphone className="w-10 h-10 text-primary-foreground" />
          </motion.div>

          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            حمّل <span className="text-gradient">Shiftaty</span> الآن
          </h2>
          <p className="text-muted-foreground text-lg mb-8">
            ابدأ في تنظيم شفتاتك وحساب دخلك بكل سهولة ودقة
          </p>

          {/* Download Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
            <Button
              asChild
              size="lg"
              className="text-lg px-8 py-6 gradient-primary hover:opacity-90 transition-opacity shadow-lg shadow-primary/25"
            >
              <a
                href="https://t.me/shiftaty"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Send className="w-5 h-5 ml-2" />
                حمّل من Telegram
              </a>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="text-lg px-8 py-6 border-2 border-secondary text-secondary hover:bg-secondary/10"
            >
              <a
                href="https://www.mediafire.com/file/3n0kyllhr90o32j/Shiftaty.apk/file"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Download className="w-5 h-5 ml-2" />
                تحميل APK مباشر
              </a>
            </Button>
          </div>

          {/* Note */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
            className="inline-flex items-center gap-2 bg-muted/50 text-muted-foreground px-4 py-2 rounded-full text-sm"
          >
            <Info className="w-4 h-4" />
            <span>التطبيق متاح حالياً على أندرويد (APK)</span>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default DownloadSection;
