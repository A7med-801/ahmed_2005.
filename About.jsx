import { motion } from 'framer-motion'
import { MapPin, Mail, Phone, Linkedin } from 'lucide-react'

const About = () => {
  const contactInfo = [
    { icon: Mail, text: 'ahmedghannam801@gmail.com', href: 'mailto:ahmedghannam801@gmail.com' },
    { icon: Phone, text: '+201027053876', href: 'tel:+201027053876' },
    { icon: MapPin, text: 'Tanta, Gharbia, Egypt' },
    { icon: Linkedin, text: 'linkedin.com/in/ahmed-ebrahim-7233a3323', href: 'https://linkedin.com/in/ahmed-ebrahim-7233a3323' }
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  }

  const itemVariants = {
    hidden: { y: 50, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.6,
        ease: "easeOut"
      }
    }
  }

  return (
    <section id="about" className="py-20 relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
        >
          {/* Section Title */}
          <motion.div variants={itemVariants} className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4 bg-gradient-to-r from-primary via-blue-500 to-purple-600 bg-clip-text text-transparent">
              About Me
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-primary to-blue-500 mx-auto rounded-full" />
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left Column - Summary */}
            <motion.div variants={itemVariants} className="space-y-6">
              <div className="bg-card/50 backdrop-blur-sm border border-border rounded-2xl p-8 shadow-lg">
                <h3 className="text-2xl font-semibold mb-6 text-primary">
                  Who I Am
                </h3>
                <p className="text-lg leading-relaxed text-muted-foreground mb-6">
                  A motivated BIS student with over 6 years of experience in customer service, sales, and supervision across retail and food sectors. Certified in Web Development, Cybersecurity Awareness, and AI Fundamentals.
                </p>
                <p className="text-lg leading-relaxed text-muted-foreground mb-6">
                  Currently training in Data Analysis at NTI with hands-on experience in Excel, Power BI, Python (Pandas, Seaborn), and SQL. Passionate about solving problems, improving service quality, and leveraging technology for data-driven decision making.
                </p>
                
                {/* Skills Highlight */}
                <div className="grid grid-cols-2 gap-4 mt-8">
                  {[
                    'Data Analysis',
                    'Customer Experience',
                    'Web Development',
                    'Problem Solving',
                    'Team Leadership',
                    'AI & Technology'
                  ].map((skill, index) => (
                    <motion.div
                      key={skill}
                      initial={{ scale: 0 }}
                      whileInView={{ scale: 1 }}
                      transition={{ delay: index * 0.1 }}
                      className="bg-primary/10 border border-primary/20 rounded-lg p-3 text-center"
                    >
                      <span className="text-sm font-medium text-primary">{skill}</span>
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.div>

            {/* Right Column - Contact Info */}
            <motion.div variants={itemVariants} className="space-y-6">
              <div className="bg-card/50 backdrop-blur-sm border border-border rounded-2xl p-8 shadow-lg">
                <h3 className="text-2xl font-semibold mb-6 text-primary">
                  Get In Touch
                </h3>
                <div className="space-y-4">
                  {contactInfo.map((item, index) => (
                    <motion.div
                      key={index}
                      initial={{ x: 50, opacity: 0 }}
                      whileInView={{ x: 0, opacity: 1 }}
                      transition={{ delay: index * 0.1 }}
                      className="flex items-center space-x-4 p-4 rounded-lg hover:bg-accent/50 transition-colors duration-200"
                    >
                      <div className="flex-shrink-0">
                        <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
                          <item.icon className="w-5 h-5 text-primary" />
                        </div>
                      </div>
                      <div className="flex-1">
                        {item.href ? (
                          <a
                            href={item.href}
                            target={item.href.startsWith('http') ? '_blank' : undefined}
                            rel={item.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                            className="text-foreground hover:text-primary transition-colors duration-200 break-all"
                          >
                            {item.text}
                          </a>
                        ) : (
                          <span className="text-foreground">{item.text}</span>
                        )}
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>

              {/* Stats */}
              <motion.div
                variants={itemVariants}
                className="bg-card/50 backdrop-blur-sm border border-border rounded-2xl p-8 shadow-lg"
              >
                <h3 className="text-xl font-semibold mb-6 text-primary">
                  Quick Stats
                </h3>
                <div className="grid grid-cols-2 gap-6">
                  <div className="text-center">
                    <div className="text-3xl font-bold text-primary mb-2">6+</div>
                    <div className="text-sm text-muted-foreground">Years Experience</div>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl font-bold text-primary mb-2">5+</div>
                    <div className="text-sm text-muted-foreground">Certifications</div>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl font-bold text-primary mb-2">2</div>
                    <div className="text-sm text-muted-foreground">Active Roles</div>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl font-bold text-primary mb-2">100%</div>
                    <div className="text-sm text-muted-foreground">Dedication</div>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default About

