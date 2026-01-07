import { motion } from "framer-motion";
import { Calendar, Coins, FileText, Moon, Shield, Clock } from "lucide-react";

const features = [
  {
    icon: Calendar,
    title: "إدارة الشفتات",
    description: "أضف، عدّل، واحذف شفتاتك بسهولة من واجهة تقويم بسيطة",
    color: "primary",
  },
  {
    icon: Coins,
    title: "حساب الدخل تلقائي",
    description: "الدخل يتحسب تلقائياً حسب كل مستشفى ونوع الشفت",
    color: "secondary",
  },
  {
    icon: FileText,
    title: "تقارير PDF",
    description: "تقارير شهرية جاهزة للطباعة بالعربي والإنجليزي",
    color: "primary",
  },
  {
    icon: Moon,
    title: "وضع ليلي",
    description: "Dark Mode مريح للعين في شفتات الليل",
    color: "secondary",
  },
  {
    icon: Shield,
    title: "خصوصية ١٠٠٪",
    description: "كل بياناتك محفوظة على جهازك فقط - بدون سيرفرات",
    color: "primary",
  },
  {
    icon: Clock,
    title: "سريع وخفيف",
    description: "تطبيق خفيف يعمل بدون إنترنت في أي وقت",
    color: "secondary",
  },
];

const FeaturesSection = () => {
  return (
    <section className="section-padding" id="features">
      <div className="container mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            مميزات <span className="text-gradient">شفتاتي</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            كل اللي تحتاجه لإدارة شفتاتك في مكان واحد
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="feature-card group"
            >
              <div
                className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-4 transition-transform group-hover:scale-110 ${
                  feature.color === "primary"
                    ? "bg-primary/10 text-primary"
                    : "bg-secondary/10 text-secondary"
                }`}
              >
                <feature.icon className="w-7 h-7" />
              </div>
              <h3 className="text-xl font-bold mb-2">{feature.title}</h3>
              <p className="text-muted-foreground leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;
