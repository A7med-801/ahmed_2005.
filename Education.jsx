import { motion } from 'framer-motion'
import { GraduationCap, Calendar, MapPin, BookOpen, Award } from 'lucide-react'

const Education = () => {
  const education = {
    degree: "Bachelor's degree, Information Technology",
    institution: "Higher Institute of Engineering and Technology – Kafr Elsheikh",
    period: "Sep 2024 – Jul 2028",
    location: "Kafr Elsheikh, Egypt",
    status: "Currently Enrolled",
    description: "Pursuing a comprehensive education in Information Technology with focus on Business Information Systems (BIS), combining technical skills with business acumen.",
    highlights: [
      "Business Information Systems (BIS) specialization",
      "Data analysis and management techniques",
      "Software development methodologies",
      "Database design and implementation",
      "System analysis and design",
      "Project management principles"
    ],
    relevantCourses: [
      "Database Management Systems",
      "Software Engineering",
      "Data Structures & Algorithms",
      "Business Process Analysis",
      "Information Systems Security",
      "Web Development Technologies"
    ]
  }

  const achievements = [
    {
      title: "Academic Excellence",
      description: "Maintaining strong academic performance while balancing practical experience",
      icon: Award
    },
    {
      title: "Practical Application",
      description: "Applying theoretical knowledge through real-world projects and internships",
      icon: BookOpen
    },
    {
      title: "Continuous Learning",
      description: "Pursuing additional certifications alongside formal education",
      icon: GraduationCap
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
    <section id="education" className="py-20 relative">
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
              Education
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-primary to-blue-500 mx-auto rounded-full" />
            <p className="text-lg text-muted-foreground mt-6 max-w-2xl mx-auto">
              Building a strong foundation in Information Technology and Business Systems
            </p>
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-12 items-start">
            {/* Main Education Card */}
            <motion.div variants={itemVariants}>
              <div className="bg-card/50 backdrop-blur-sm border border-border rounded-2xl p-8 shadow-lg">
                {/* Header */}
                <div className="flex items-start mb-6">
                  <div className="w-16 h-16 bg-gradient-to-br from-primary to-blue-500 rounded-full flex items-center justify-center mr-4 flex-shrink-0">
                    <GraduationCap className="w-8 h-8 text-white" />
                  </div>
                  <div className="flex-1">
                    <div className="inline-block px-3 py-1 bg-green-500/10 text-green-500 text-xs font-medium rounded-full mb-2">
                      {education.status}
                    </div>
                    <h3 className="text-xl font-bold text-foreground mb-1">
                      {education.degree}
                    </h3>
                    <h4 className="text-lg font-semibold text-primary mb-2">
                      {education.institution}
                    </h4>
                  </div>
                </div>

                {/* Meta Information */}
                <div className="flex flex-wrap gap-4 text-sm text-muted-foreground mb-6">
                  <div className="flex items-center">
                    <Calendar className="w-4 h-4 mr-2" />
                    {education.period}
                  </div>
                  <div className="flex items-center">
                    <MapPin className="w-4 h-4 mr-2" />
                    {education.location}
                  </div>
                </div>

                {/* Description */}
                <p className="text-muted-foreground mb-6 leading-relaxed">
                  {education.description}
                </p>

                {/* Key Highlights */}
                <div className="mb-6">
                  <h5 className="font-semibold text-foreground mb-3">Program Highlights:</h5>
                  <div className="grid grid-cols-1 gap-2">
                    {education.highlights.map((highlight, index) => (
                      <motion.div
                        key={index}
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.1 }}
                        className="flex items-start"
                      >
                        <span className="w-1.5 h-1.5 bg-primary rounded-full mt-2 mr-3 flex-shrink-0" />
                        <span className="text-sm text-muted-foreground">{highlight}</span>
                      </motion.div>
                    ))}
                  </div>
                </div>

                {/* Progress Indicator */}
                <div className="mb-6">
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-sm font-medium text-foreground">Academic Progress</span>
                    <span className="text-sm text-muted-foreground">Year 1 of 4</span>
                  </div>
                  <div className="w-full bg-muted rounded-full h-2">
                    <motion.div
                      className="h-full bg-gradient-to-r from-primary to-blue-500 rounded-full"
                      initial={{ width: 0 }}
                      whileInView={{ width: "25%" }}
                      transition={{ duration: 1, delay: 0.5 }}
                    />
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Right Column */}
            <div className="space-y-8">
              {/* Relevant Courses */}
              <motion.div variants={itemVariants}>
                <div className="bg-card/50 backdrop-blur-sm border border-border rounded-2xl p-6 shadow-lg">
                  <h4 className="text-lg font-semibold text-foreground mb-4 flex items-center">
                    <BookOpen className="w-5 h-5 text-primary mr-2" />
                    Relevant Coursework
                  </h4>
                  <div className="grid grid-cols-1 gap-3">
                    {education.relevantCourses.map((course, index) => (
                      <motion.div
                        key={index}
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        transition={{ delay: index * 0.1 }}
                        className="bg-accent/30 border border-accent rounded-lg p-3 hover:bg-accent/50 transition-colors duration-200"
                      >
                        <span className="text-sm font-medium text-foreground">{course}</span>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </motion.div>

              {/* Achievements */}
              <motion.div variants={itemVariants}>
                <div className="bg-card/50 backdrop-blur-sm border border-border rounded-2xl p-6 shadow-lg">
                  <h4 className="text-lg font-semibold text-foreground mb-4">
                    Academic Achievements
                  </h4>
                  <div className="space-y-4">
                    {achievements.map((achievement, index) => (
                      <motion.div
                        key={index}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.2 }}
                        className="flex items-start p-3 rounded-lg hover:bg-accent/30 transition-colors duration-200"
                      >
                        <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center mr-3 flex-shrink-0">
                          <achievement.icon className="w-4 h-4 text-primary" />
                        </div>
                        <div>
                          <h5 className="font-medium text-foreground mb-1">{achievement.title}</h5>
                          <p className="text-sm text-muted-foreground">{achievement.description}</p>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </motion.div>

              {/* Future Goals */}
              <motion.div variants={itemVariants}>
                <div className="bg-gradient-to-br from-primary/10 to-blue-500/10 border border-primary/20 rounded-2xl p-6">
                  <h4 className="text-lg font-semibold text-primary mb-3">
                    Academic Goals
                  </h4>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    <li className="flex items-start">
                      <span className="w-1.5 h-1.5 bg-primary rounded-full mt-2 mr-3 flex-shrink-0" />
                      Graduate with honors in Information Technology
                    </li>
                    <li className="flex items-start">
                      <span className="w-1.5 h-1.5 bg-primary rounded-full mt-2 mr-3 flex-shrink-0" />
                      Complete capstone project in data analytics
                    </li>
                    <li className="flex items-start">
                      <span className="w-1.5 h-1.5 bg-primary rounded-full mt-2 mr-3 flex-shrink-0" />
                      Pursue advanced certifications in emerging technologies
                    </li>
                  </ul>
                </div>
              </motion.div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default Education

