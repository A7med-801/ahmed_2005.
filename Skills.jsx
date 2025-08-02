import { motion } from 'framer-motion'
import { Code, Database, BarChart3, Brain, Users, Globe } from 'lucide-react'

const Skills = () => {
  const skillCategories = [
    {
      title: 'Data Analysis',
      icon: BarChart3,
      skills: [
        { name: 'Excel', level: 90 },
        { name: 'Power BI', level: 85 },
        { name: 'Python (Pandas, Seaborn)', level: 80 },
        { name: 'SQL', level: 75 },
        { name: 'Statistical Analysis', level: 70 }
      ]
    },
    {
      title: 'Web Development',
      icon: Code,
      skills: [
        { name: 'HTML/CSS', level: 85 },
        { name: 'JavaScript', level: 80 },
        { name: 'React.js', level: 75 },
        { name: 'Responsive Design', level: 90 },
        { name: 'Web Fundamentals', level: 85 }
      ]
    },
    {
      title: 'Technology & AI',
      icon: Brain,
      skills: [
        { name: 'AI Fundamentals', level: 80 },
        { name: 'Cybersecurity Awareness', level: 75 },
        { name: 'Digital Marketing', level: 85 },
        { name: 'Prompt Engineering', level: 90 },
        { name: 'Technology Integration', level: 80 }
      ]
    },
    {
      title: 'Business & Leadership',
      icon: Users,
      skills: [
        { name: 'Customer Service', level: 95 },
        { name: 'Team Leadership', level: 90 },
        { name: 'Sales & Supervision', level: 85 },
        { name: 'Problem Solving', level: 90 },
        { name: 'Project Management', level: 80 }
      ]
    }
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
    <section id="skills" className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
        >
          {/* Section Title */}
          <motion.div variants={itemVariants} className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4 bg-gradient-to-r from-primary via-blue-500 to-purple-600 bg-clip-text text-transparent">
              Skills & Expertise
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-primary to-blue-500 mx-auto rounded-full" />
            <p className="text-lg text-muted-foreground mt-6 max-w-2xl mx-auto">
              A comprehensive skill set spanning data analysis, web development, and business leadership
            </p>
          </motion.div>

          {/* Skills Grid */}
          <div className="grid md:grid-cols-2 gap-8">
            {skillCategories.map((category, categoryIndex) => (
              <motion.div
                key={category.title}
                variants={itemVariants}
                className="bg-card/50 backdrop-blur-sm border border-border rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow duration-300"
              >
                {/* Category Header */}
                <div className="flex items-center mb-6">
                  <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mr-4">
                    <category.icon className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="text-xl font-semibold text-foreground">
                    {category.title}
                  </h3>
                </div>

                {/* Skills List */}
                <div className="space-y-4">
                  {category.skills.map((skill, skillIndex) => (
                    <motion.div
                      key={skill.name}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ 
                        delay: categoryIndex * 0.2 + skillIndex * 0.1,
                        duration: 0.5 
                      }}
                      className="space-y-2"
                    >
                      <div className="flex justify-between items-center">
                        <span className="text-sm font-medium text-foreground">
                          {skill.name}
                        </span>
                        <span className="text-sm text-muted-foreground">
                          {skill.level}%
                        </span>
                      </div>
                      
                      {/* Progress Bar */}
                      <div className="w-full bg-muted rounded-full h-2 overflow-hidden">
                        <motion.div
                          className="h-full bg-gradient-to-r from-primary to-blue-500 rounded-full"
                          initial={{ width: 0 }}
                          whileInView={{ width: `${skill.level}%` }}
                          transition={{ 
                            delay: categoryIndex * 0.2 + skillIndex * 0.1 + 0.3,
                            duration: 1,
                            ease: "easeOut"
                          }}
                        />
                      </div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>

          {/* Additional Skills Highlights */}
          <motion.div
            variants={itemVariants}
            className="mt-16 bg-card/30 backdrop-blur-sm border border-border rounded-2xl p-8"
          >
            <h3 className="text-2xl font-semibold text-center mb-8 text-primary">
              Core Competencies
            </h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {[
                { icon: BarChart3, title: 'Data Visualization', desc: 'Power BI & Python' },
                { icon: Database, title: 'Data Management', desc: 'SQL & Excel' },
                { icon: Globe, title: 'Web Technologies', desc: 'Modern Stack' },
                { icon: Brain, title: 'AI Integration', desc: 'Prompt Engineering' }
              ].map((item, index) => (
                <motion.div
                  key={item.title}
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  transition={{ delay: index * 0.1, duration: 0.5 }}
                  className="text-center p-4 rounded-lg hover:bg-accent/50 transition-colors duration-200"
                >
                  <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-3">
                    <item.icon className="w-6 h-6 text-primary" />
                  </div>
                  <h4 className="font-semibold text-foreground mb-1">{item.title}</h4>
                  <p className="text-sm text-muted-foreground">{item.desc}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}

export default Skills

