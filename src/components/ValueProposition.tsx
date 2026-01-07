import { motion } from "framer-motion";
import { AlertTriangle, CheckCircle2, Clock, FileSpreadsheet, Calculator } from "lucide-react";

const ValueProposition = () => {
  const problems = [
    { icon: FileSpreadsheet, text: "ورق وأقلام وحسابات يدوية" },
    { icon: Calculator, text: "أخطاء في حساب الدخل" },
    { icon: Clock, text: "وقت ضايع في التنظيم" },
  ];

  const solutions = [
    { icon: CheckCircle2, text: "كل شفتاتك في مكان واحد" },
    { icon: CheckCircle2, text: "حساب تلقائي ودقيق للدخل" },
    { icon: CheckCircle2, text: "تقارير جاهزة في ثواني" },
  ];

  return (
    <section className="section-padding bg-muted/30">
      <div className="container mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            ليه <span className="text-gradient">شفتاتي</span> مختلف؟
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            عارفين إن إدارة الشفتات وحساب الدخل مش سهلة، علشان كده صممنا تطبيق يحل المشكلة من جذورها
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8 lg:gap-16 max-w-4xl mx-auto">
          {/* Problems */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <div className="absolute inset-0 bg-destructive/5 rounded-3xl transform rotate-1" />
            <div className="relative bg-card rounded-3xl p-8 border border-destructive/20">
              <div className="flex items-center gap-3 mb-6">
                <div className="p-3 bg-destructive/10 rounded-xl">
                  <AlertTriangle className="w-6 h-6 text-destructive" />
                </div>
                <h3 className="text-xl font-bold">قبل شفتاتي</h3>
              </div>
              <ul className="space-y-4">
                {problems.map((problem, index) => (
                  <motion.li
                    key={index}
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 + 0.3 }}
                    className="flex items-center gap-3 text-muted-foreground"
                  >
                    <problem.icon className="w-5 h-5 text-destructive/60 flex-shrink-0" />
                    <span>{problem.text}</span>
                  </motion.li>
                ))}
              </ul>
            </div>
          </motion.div>

          {/* Solutions */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative"
          >
            <div className="absolute inset-0 bg-secondary/10 rounded-3xl transform -rotate-1" />
            <div className="relative bg-card rounded-3xl p-8 border border-secondary/30">
              <div className="flex items-center gap-3 mb-6">
                <div className="p-3 bg-secondary/10 rounded-xl">
                  <CheckCircle2 className="w-6 h-6 text-secondary" />
                </div>
                <h3 className="text-xl font-bold">مع شفتاتي</h3>
              </div>
              <ul className="space-y-4">
                {solutions.map((solution, index) => (
                  <motion.li
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 + 0.5 }}
                    className="flex items-center gap-3"
                  >
                    <solution.icon className="w-5 h-5 text-secondary flex-shrink-0" />
                    <span>{solution.text}</span>
                  </motion.li>
                ))}
              </ul>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ValueProposition;
