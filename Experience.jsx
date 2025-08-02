import { motion } from 'framer-motion'
import { Calendar, MapPin, Briefcase, Users, TrendingUp } from 'lucide-react'

const Experience = () => {
  const experiences = [
    {
      title: 'Data Analyst Trainee',
      company: 'National Telecommunication Institute (NTI)',
      location: 'Egypt',
      period: 'July 2025 – Present',
      type: 'Training Program',
      description: 'Intensive training program focusing on data analysis and visualization techniques.',
      responsibilities: [
        'Exploratory Data Analysis (EDA) and data cleaning',
        'Data visualization using Excel and Power BI',
        'Python programming with Pandas and Seaborn libraries',
        'SQL database querying and management',
        'Statistical analysis and reporting'
      ],
      skills: ['Excel', 'Power BI', 'Python', 'SQL', 'Statistical Analysis'],
      icon: TrendingUp,
      color: 'from-blue-500 to-cyan-500'
    },
    {
      title: 'Leader in HR/Media Volunteer',
      company: 'EYE, Ministry of Youth & Sports',
      location: 'Tanta, Egypt',
      period: 'March 2025 – Present',
      type: 'Volunteer Leadership',
      description: 'Leading volunteer initiatives focused on youth empowerment and community engagement.',
      responsibilities: [
        'Youth empowerment program development',
        'Event planning and coordination',
        'Public relations and media management',
        'Team leadership and volunteer coordination',
        'Community outreach and engagement'
      ],
      skills: ['Leadership', 'Event Planning', 'Public Relations', 'Team Management'],
      icon: Users,
      color: 'from-green-500 to-emerald-500'
    },
    {
      title: 'Customer Service & Sales Professional',
      company: 'Retail & Food Sectors',
      location: 'Egypt',
      period: '2019 – 2025 (6+ Years)',
      type: 'Professional Experience',
      description: 'Extensive experience in customer service, sales, and supervision across multiple industries.',
      responsibilities: [
        'Customer service excellence and relationship management',
        'Sales target achievement and revenue growth',
        'Team supervision and training',
        'Quality improvement initiatives',
        'Problem resolution and customer satisfaction'
      ],
      skills: ['Customer Service', 'Sales', 'Supervision', 'Problem Solving'],
      icon: Briefcase,
      color: 'from-purple-500 to-pink-500'
    }
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.3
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
    <section id="experience" className="py-20 relative">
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
              Professional Experience
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-primary to-blue-500 mx-auto rounded-full" />
            <p className="text-lg text-muted-foreground mt-6 max-w-2xl mx-auto">
              Over 6 years of diverse experience spanning data analysis, leadership, and customer service
            </p>
          </motion.div>

          {/* Timeline */}
          <div className="relative">
            {/* Timeline Line */}
            <div className="absolute left-4 md:left-1/2 transform md:-translate-x-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary via-blue-500 to-purple-500" />

            {/* Experience Items */}
            <div className="space-y-12">
              {experiences.map((exp, index) => (
                <motion.div
                  key={index}
                  variants={itemVariants}
                  className={`relative flex items-center ${
                    index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                  }`}
                >
                  {/* Timeline Dot */}
                  <div className="absolute left-4 md:left-1/2 transform md:-translate-x-1/2 w-8 h-8 bg-background border-4 border-primary rounded-full flex items-center justify-center z-10">
                    <exp.icon className="w-4 h-4 text-primary" />
                  </div>

                  {/* Content Card */}
                  <div className={`w-full md:w-5/12 ml-16 md:ml-0 ${
                    index % 2 === 0 ? 'md:mr-auto md:pr-8' : 'md:ml-auto md:pl-8'
                  }`}>
                    <motion.div
                      whileHover={{ scale: 1.02 }}
                      className="bg-card/50 backdrop-blur-sm border border-border rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300"
                    >
                      {/* Header */}
                      <div className="mb-4">
                        <div className={`inline-block px-3 py-1 rounded-full text-xs font-medium bg-gradient-to-r ${exp.color} text-white mb-2`}>
                          {exp.type}
                        </div>
                        <h3 className="text-xl font-bold text-foreground mb-1">
                          {exp.title}
                        </h3>
                        <h4 className="text-lg font-semibold text-primary mb-2">
                          {exp.company}
                        </h4>
                        
                        {/* Meta Info */}
                        <div className="flex flex-wrap gap-4 text-sm text-muted-foreground mb-3">
                          <div className="flex items-center">
                            <Calendar className="w-4 h-4 mr-1" />
                            {exp.period}
                          </div>
                          <div className="flex items-center">
                            <MapPin className="w-4 h-4 mr-1" />
                            {exp.location}
                          </div>
                        </div>
                      </div>

                      {/* Description */}
                      <p className="text-muted-foreground mb-4 leading-relaxed">
                        {exp.description}
                      </p>

                      {/* Responsibilities */}
                      <div className="mb-4">
                        <h5 className="font-semibold text-foreground mb-2">Key Responsibilities:</h5>
                        <ul className="space-y-1">
                          {exp.responsibilities.map((resp, respIndex) => (
                            <li key={respIndex} className="text-sm text-muted-foreground flex items-start">
                              <span className="w-1.5 h-1.5 bg-primary rounded-full mt-2 mr-2 flex-shrink-0" />
                              {resp}
                            </li>
                          ))}
                        </ul>
                      </div>

                      {/* Skills */}
                      <div>
                        <h5 className="font-semibold text-foreground mb-2">Skills Applied:</h5>
                        <div className="flex flex-wrap gap-2">
                          {exp.skills.map((skill, skillIndex) => (
                            <span
                              key={skillIndex}
                              className="px-2 py-1 bg-primary/10 text-primary text-xs rounded-full border border-primary/20"
                            >
                              {skill}
                            </span>
                          ))}
                        </div>
                      </div>
                    </motion.div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Summary Stats */}
          <motion.div
            variants={itemVariants}
            className="mt-16 bg-card/30 backdrop-blur-sm border border-border rounded-2xl p-8"
          >
            <h3 className="text-2xl font-semibold text-center mb-8 text-primary">
              Experience Highlights
            </h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {[
                { number: '6+', label: 'Years Experience', icon: Calendar },
                { number: '3', label: 'Active Roles', icon: Briefcase },
                { number: '100%', label: 'Commitment', icon: TrendingUp },
                { number: '∞', label: 'Growth Mindset', icon: Users }
              ].map((stat, index) => (
                <motion.div
                  key={stat.label}
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  transition={{ delay: index * 0.1, duration: 0.5 }}
                  className="text-center p-4 rounded-lg hover:bg-accent/50 transition-colors duration-200"
                >
                  <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-3">
                    <stat.icon className="w-6 h-6 text-primary" />
                  </div>
                  <div className="text-2xl font-bold text-primary mb-1">{stat.number}</div>
                  <div className="text-sm text-muted-foreground">{stat.label}</div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}

export default Experience

