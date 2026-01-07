import { motion } from "framer-motion";
import { Heart, RefreshCw, MessageCircle, Stethoscope } from "lucide-react";

const TrustSection = () => {
  const trustPoints = [
    {
      icon: Stethoscope,
      title: "من دكتور لدكتور",
      description: "التطبيق مصمم من طبيب فاهم احتياجات زملاؤه",
    },
    {
      icon: RefreshCw,
      title: "تحديثات مستمرة",
      description: "بنضيف مميزات جديدة باستمرار حسب طلباتكم",
    },
    {
      icon: MessageCircle,
      title: "دعم سريع",
      description: "تواصل معانا في أي وقت على Telegram",
    },
  ];

  return (
    <section className="section-padding bg-muted/30">
      <div className="container mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center gap-2 text-secondary mb-4">
            <Heart className="w-6 h-6 fill-secondary" />
            <span className="font-semibold text-lg">Made with love</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold">
            صنع بحب <span className="text-gradient">من دكتور لدكتور</span>
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto">
          {trustPoints.map((point, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="text-center p-6"
            >
              <div className="w-16 h-16 mx-auto mb-4 bg-gradient-to-br from-primary/10 to-secondary/10 rounded-2xl flex items-center justify-center">
                <point.icon className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-xl font-bold mb-2">{point.title}</h3>
              <p className="text-muted-foreground">{point.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TrustSection;
