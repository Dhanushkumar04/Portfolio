import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { Code, Brain, Cloud, PenTool, BarChart } from 'lucide-react';
import TiltCard from '@/components/ui/TiltCard';
import dhanushPhoto from './dhanush.png';

const About = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, type: 'spring', stiffness: 100 },
    },
  } as const;

  const highlights = [
    {
      icon: Code,
      title: 'Full-Stack Web Development',
      description:
        'React.js, TypeScript, Node.js, Express.js, FastAPI, REST APIs, PostgreSQL, MongoDB, and Supabase. Building responsive applications, authentication systems, dashboards, and database-driven platforms.',
    },
    {
      icon: PenTool,
      title: 'UI/UX Design',
      description:
        'Figma, Adobe XD, wireframing, high-fidelity prototyping, responsive layouts, reusable UI components, and interactive user experiences for web and mobile platforms.',
    },
    {
      icon: BarChart,
      title: 'Data Analytics & Business Intelligence',
      description:
        'Advanced Excel, SQL, Python, Power BI, Tableau, Looker Studio, DAX, ETL, KPI tracking, MIS reporting, and interactive business intelligence dashboards.',
    },
    {
      icon: Brain,
      title: 'AI & Machine Learning',
      description:
        'Python, Scikit-learn, XGBoost, Random Forest, SHAP, predictive analytics, explainable AI, and intelligent applications with AI API integrations.',
    },
    {
      icon: Cloud,
      title: 'Cloud, Deployment & Development',
      description:
        'Git, GitHub, AWS EC2, S3, IAM, Vercel, Render, Postman, debugging, API testing, code reviews, and AI-assisted development workflows.',
    },
  ];

  return (
    <section id="about" className="py-24 relative overflow-hidden bg-background">
      {/* Background Grids */}
      <div className="absolute inset-0 bg-grid-lines opacity-[0.02] pointer-events-none" />
      <div className="absolute inset-0 bg-gradient-to-b from-background via-muted/5 to-background pointer-events-none" />

      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          className="max-w-6xl mx-auto"
        >
          {/* Section Header */}
          <motion.div variants={itemVariants} className="text-center mb-20">
            <h2 className="text-4xl md:text-6xl font-bold mb-6 text-gradient pb-2">
              About Me
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed mb-4">
              I'm a Computer Science Engineering graduate and passionate technologist who enjoys transforming ideas into impactful digital solutions. With hands-on experience across full-stack development, UI/UX design, and data analytics, I specialize in building responsive web applications, designing intuitive interfaces, developing interactive dashboards, and creating intelligent data-driven solutions.
            </p>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              From developing database-driven applications and integrating REST APIs to analyzing large datasets and building interactive Power BI dashboards, I enjoy exploring different areas of technology and solving real-world problems through continuous learning, creativity, and innovation.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-16 items-center">
            {/* Profile Image & Info */}
            <motion.div variants={itemVariants} className="space-y-8 flex flex-col items-center md:items-stretch">
              <TiltCard className="w-80 h-80 mx-auto relative p-0 overflow-visible border-none bg-transparent hover:shadow-[0_20px_60px_rgba(139,92,246,0.3)] rounded-3xl">
                <div className="absolute inset-0 bg-gradient-to-br from-portfolio-purple via-portfolio-pink to-portfolio-cyan rounded-3xl opacity-80 blur-sm pointer-events-none" />
                <div className="w-full h-full bg-gradient-to-br from-portfolio-purple to-portfolio-cyan rounded-3xl opacity-80" />
                <div className="absolute inset-2 bg-secondary/95 backdrop-blur-md rounded-2xl flex items-center justify-center border border-white/5 overflow-hidden">
                  <img
                    src={dhanushPhoto}
                    alt="Dhanush Kumar"
                    className="w-full h-full object-cover object-top transition-transform duration-500 hover:scale-105 select-none"
                    onError={(e) => {
                      // Fallback in case of load failure
                      e.currentTarget.src = '/placeholder.svg';
                    }}
                  />
                </div>
                <div className="absolute -top-4 -right-4 w-12 h-12 bg-portfolio-purple/20 border border-portfolio-purple/35 rounded-full flex items-center justify-center animate-float shadow-lg backdrop-blur-xl">
                  <span className="text-xl">✨</span>
                </div>
                <div
                  className="absolute -bottom-4 -left-4 w-10 h-10 bg-portfolio-cyan/20 border border-portfolio-cyan/35 rounded-full flex items-center justify-center animate-float shadow-lg backdrop-blur-xl"
                  style={{ animationDelay: '1.5s' }}
                >
                  <span className="text-base">🚀</span>
                </div>
              </TiltCard>

              <div className="text-center md:text-left mt-8 space-y-4">
                <h3 className="text-2xl font-bold mb-2 flex items-center justify-center md:justify-start gap-2">
                  Hey there!
                </h3>
                <p className="text-muted-foreground leading-relaxed text-base md:text-lg">
                  I'm Dhanush, a freelance full-stack developer, UI/UX designer, and data analytics enthusiast based in Bengaluru, India.
                </p>
                <p className="text-muted-foreground leading-relaxed text-base">
                  I graduated with a degree in Computer Science and Engineering from Kumaraguru College of Technology. Since then, I've been expanding my expertise through internships, freelance development, and hands-on projects across software development and data analytics.
                </p>
                <p className="text-muted-foreground leading-relaxed text-base">
                  I've built full-stack applications using React, TypeScript, Node.js, Express.js, and PostgreSQL, designed interactive web and mobile experiences using Figma, and developed analytical solutions using Python, SQL, Power BI, Tableau, and Looker Studio.
                </p>
                <p className="text-muted-foreground leading-relaxed text-base">
                  I'm particularly interested in combining clean code, thoughtful design, and data-driven thinking to create meaningful digital products that solve practical problems.
                </p>
              </div>
            </motion.div>

            {/* Highlights Grid with 3D TiltCards */}
            <div className="space-y-6">
              {highlights.map((highlight, index) => {
                const Icon = highlight.icon;
                return (
                  <motion.div
                    key={highlight.title}
                    variants={itemVariants}
                    custom={index}
                  >
                    <TiltCard className="p-5 border-white/5 hover:border-white/20 transition-all duration-350">
                      <div className="flex items-start space-x-4">
                        <div className="p-3 bg-portfolio-purple/10 rounded-2xl group-hover:bg-portfolio-purple/20 transition-colors border border-portfolio-purple/20 text-portfolio-purple-light flex items-center justify-center shrink-0">
                          <Icon className="w-6 h-6" />
                        </div>
                        <div>
                          <h4 className="text-lg md:text-xl font-bold mb-2 text-white">
                            {highlight.title}
                          </h4>
                          <p className="text-sm md:text-base text-muted-foreground leading-relaxed">
                            {highlight.description}
                          </p>
                        </div>
                      </div>
                    </TiltCard>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
