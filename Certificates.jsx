import { motion } from 'framer-motion'
import { Award, ExternalLink, Calendar, Building, X } from 'lucide-react'
import { Button } from '@/components/ui/button.jsx'
import { useState } from 'react'

const Certificates = () => {
  const [selectedCertificate, setSelectedCertificate] = useState(null)

  const certificates = [
    {
      id: 1,
      title: "Start Your Career in Digital Marketing",
      issuer: "Mahara-Tech (Information Technology Institute)",
      date: "April 11, 2025",
      category: "Digital Marketing",
      description: "Comprehensive course covering digital marketing fundamentals, including SEO, social media marketing, content strategy, and analytics.",
      skills: ["Digital Marketing", "SEO", "Social Media", "Content Strategy", "Analytics"],
      credentialId: "NE5IPAKgXD",
      verificationUrl: "#",
      logo: "🎯",
      color: "from-orange-500 to-red-500"
    },
    {
      id: 2,
      title: "Web Development Fundamentals",
      issuer: "SprintUp",
      date: "2025",
      category: "Web Development",
      description: "Foundational course in web development covering HTML, CSS, JavaScript, and modern development practices.",
      skills: ["HTML", "CSS", "JavaScript", "Responsive Design", "Web Standards"],
      credentialId: "SPR-45FSF5",
      verificationUrl: "#",
      logo: "💻",
      color: "from-green-500 to-emerald-500"
    },
    {
      id: 3,
      title: "Cybersecurity for All",
      issuer: "Mahara-Tech & EG|CERT",
      date: "July 5, 2025",
      category: "Cybersecurity",
      description: "Comprehensive cybersecurity awareness training covering security fundamentals, threat protection, and best practices.",
      skills: ["Cybersecurity", "Threat Protection", "Security Awareness", "Risk Management"],
      credentialId: "55PKQU5MRx",
      verificationUrl: "#",
      logo: "🔒",
      color: "from-red-500 to-pink-500"
    },
    {
      id: 4,
      title: "1 Million Prompters (AI)",
      issuer: "Dubai Future Foundation & Dubai Centre for AI",
      date: "2025",
      category: "Artificial Intelligence",
      description: "Specialized training in AI prompt engineering, covering advanced techniques for working with AI models and optimization.",
      skills: ["Prompt Engineering", "AI Integration", "Machine Learning", "AI Ethics"],
      credentialId: "AI-2025-001",
      verificationUrl: "#",
      logo: "🤖",
      color: "from-indigo-500 to-purple-500"
    },
    {
      id: 5,
      title: "Artificial Intelligence for Beginners",
      issuer: "HP LIFE & HP Foundation",
      date: "January 24, 2025",
      category: "Artificial Intelligence",
      description: "Introduction to artificial intelligence concepts, applications, and ethical considerations in business and technology.",
      skills: ["AI Fundamentals", "Technology Applications", "Business AI", "Ethics"],
      credentialId: "ce87e74-b22d-4ef7-96b3-d2c6f55dd0f3",
      verificationUrl: "#",
      logo: "🧠",
      color: "from-blue-500 to-cyan-500"
    },
    {
      id: 6,
      title: "Computer Essentials",
      issuer: "EDRAAK",
      date: "March 17, 2025",
      category: "Computer Skills",
      description: "Fundamental computer skills covering hardware, software, networks, security, and general computer operation.",
      skills: ["Computer Basics", "Hardware", "Software", "Networks", "Security"],
      credentialId: "EDRAAK-CE-2025",
      verificationUrl: "#",
      logo: "🖥️",
      color: "from-purple-500 to-indigo-500"
    },
    {
      id: 7,
      title: "Internet & Email Essentials",
      issuer: "EDRAAK",
      date: "March 17, 2025",
      category: "Digital Literacy",
      description: "Essential skills for internet browsing, email communication, and online safety practices.",
      skills: ["Internet Browsing", "Email Management", "Online Safety", "Digital Communication"],
      credentialId: "EDRAAK-IE-2025",
      verificationUrl: "#",
      logo: "📧",
      color: "from-teal-500 to-green-500"
    },
    {
      id: 8,
      title: "Word Processing",
      issuer: "EDRAAK",
      date: "March 18, 2025",
      category: "Office Skills",
      description: "Advanced word processing skills including document formatting, templates, and professional document creation.",
      skills: ["Word Processing", "Document Formatting", "Templates", "Professional Writing"],
      credentialId: "EDRAAK-WP-2025",
      verificationUrl: "#",
      logo: "📝",
      color: "from-amber-500 to-orange-500"
    },
    {
      id: 9,
      title: "Financial Literacy Sessions",
      issuer: "Egyptian Banking System Model (EBSM) & E-Bank",
      date: "2025",
      category: "Financial Literacy",
      description: "Comprehensive financial literacy training covering banking, financial planning, and economic awareness.",
      skills: ["Financial Planning", "Banking", "Economic Awareness", "Money Management"],
      credentialId: "EBSM-FL-2025",
      verificationUrl: "#",
      logo: "💰",
      color: "from-emerald-500 to-teal-500"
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

  const openModal = (certificate) => {
    setSelectedCertificate(certificate)
    document.body.style.overflow = 'hidden'
  }

  const closeModal = () => {
    setSelectedCertificate(null)
    document.body.style.overflow = 'unset'
  }

  return (
    <section id="certificates" className="py-20 relative">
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
              Certifications
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-primary to-blue-500 mx-auto rounded-full" />
            <p className="text-lg text-muted-foreground mt-6 max-w-2xl mx-auto">
              Professional certifications demonstrating expertise across multiple domains
            </p>
          </motion.div>

          {/* Certificates Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {certificates.map((cert, index) => (
              <motion.div
                key={cert.id}
                variants={itemVariants}
                whileHover={{ scale: 1.05 }}
                className="group cursor-pointer"
                onClick={() => openModal(cert)}
              >
                <div className="bg-card/50 backdrop-blur-sm border border-border rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 h-full">
                  {/* Certificate Header */}
                  <div className="flex items-start mb-4">
                    <div className={`w-16 h-16 bg-gradient-to-br ${cert.color} rounded-full flex items-center justify-center text-2xl mr-4 flex-shrink-0 group-hover:scale-110 transition-transform duration-300`}>
                      {cert.logo}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="inline-block px-2 py-1 bg-primary/10 text-primary text-xs font-medium rounded-full mb-2">
                        {cert.category}
                      </div>
                      <h3 className="text-lg font-bold text-foreground mb-1 line-clamp-2 group-hover:text-primary transition-colors duration-200">
                        {cert.title}
                      </h3>
                    </div>
                  </div>

                  {/* Issuer and Date */}
                  <div className="mb-4">
                    <div className="flex items-center text-sm text-muted-foreground mb-1">
                      <Building className="w-4 h-4 mr-1" />
                      {cert.issuer}
                    </div>
                    <div className="flex items-center text-sm text-muted-foreground">
                      <Calendar className="w-4 h-4 mr-1" />
                      {cert.date}
                    </div>
                  </div>

                  {/* Description */}
                  <p className="text-sm text-muted-foreground mb-4 line-clamp-3">
                    {cert.description}
                  </p>

                  {/* Skills Preview */}
                  <div className="mb-4">
                    <div className="flex flex-wrap gap-1">
                      {cert.skills.slice(0, 3).map((skill, skillIndex) => (
                        <span
                          key={skillIndex}
                          className="px-2 py-1 bg-accent/50 text-accent-foreground text-xs rounded-full"
                        >
                          {skill}
                        </span>
                      ))}
                      {cert.skills.length > 3 && (
                        <span className="px-2 py-1 bg-muted text-muted-foreground text-xs rounded-full">
                          +{cert.skills.length - 3} more
                        </span>
                      )}
                    </div>
                  </div>

                  {/* View Details Button */}
                  <div className="flex items-center justify-between">
                    <Button
                      variant="ghost"
                      size="sm"
                      className="text-primary hover:text-primary/80 p-0 h-auto font-medium group-hover:underline"
                    >
                      View Details
                      <ExternalLink className="w-3 h-3 ml-1" />
                    </Button>
                    <Award className="w-5 h-5 text-primary/60" />
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Summary Stats */}
          <motion.div
            variants={itemVariants}
            className="mt-16 bg-card/30 backdrop-blur-sm border border-border rounded-2xl p-8"
          >
            <h3 className="text-2xl font-semibold text-center mb-8 text-primary">
              Certification Overview
            </h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {[
                { number: '9+', label: 'Certifications', icon: Award },
                { number: '7', label: 'Domains', icon: Building },
                { number: '2025', label: 'Latest Year', icon: Calendar },
                { number: '100%', label: 'Verified', icon: ExternalLink }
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

      {/* Modal */}
      {selectedCertificate && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
          onClick={closeModal}
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            className="bg-card border border-border rounded-2xl p-8 max-w-2xl w-full max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="flex items-start justify-between mb-6">
              <div className="flex items-start">
                <div className={`w-20 h-20 bg-gradient-to-br ${selectedCertificate.color} rounded-full flex items-center justify-center text-3xl mr-4 flex-shrink-0`}>
                  {selectedCertificate.logo}
                </div>
                <div>
                  <div className="inline-block px-3 py-1 bg-primary/10 text-primary text-sm font-medium rounded-full mb-2">
                    {selectedCertificate.category}
                  </div>
                  <h3 className="text-2xl font-bold text-foreground mb-2">
                    {selectedCertificate.title}
                  </h3>
                  <p className="text-lg text-primary font-semibold">
                    {selectedCertificate.issuer}
                  </p>
                </div>
              </div>
              <Button
                variant="ghost"
                size="icon"
                onClick={closeModal}
                className="text-muted-foreground hover:text-foreground"
              >
                <X className="w-5 h-5" />
              </Button>
            </div>

            {/* Certificate Details */}
            <div className="space-y-6">
              {/* Meta Information */}
              <div className="grid md:grid-cols-2 gap-4 p-4 bg-accent/20 rounded-lg">
                <div>
                  <div className="text-sm text-muted-foreground mb-1">Issue Date</div>
                  <div className="font-medium text-foreground">{selectedCertificate.date}</div>
                </div>
                <div>
                  <div className="text-sm text-muted-foreground mb-1">Credential ID</div>
                  <div className="font-medium text-foreground">{selectedCertificate.credentialId}</div>
                </div>
              </div>

              {/* Description */}
              <div>
                <h4 className="text-lg font-semibold text-foreground mb-3">Description</h4>
                <p className="text-muted-foreground leading-relaxed">
                  {selectedCertificate.description}
                </p>
              </div>

              {/* Skills */}
              <div>
                <h4 className="text-lg font-semibold text-foreground mb-3">Skills Covered</h4>
                <div className="flex flex-wrap gap-2">
                  {selectedCertificate.skills.map((skill, index) => (
                    <span
                      key={index}
                      className="px-3 py-1 bg-primary/10 text-primary text-sm rounded-full border border-primary/20"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              {/* Actions */}
              <div className="flex gap-4 pt-4">
                <Button
                  className="flex-1 bg-gradient-to-r from-primary to-blue-500 hover:from-primary/90 hover:to-blue-500/90"
                  onClick={() => window.open(selectedCertificate.verificationUrl, '_blank')}
                >
                  <ExternalLink className="w-4 h-4 mr-2" />
                  Verify Certificate
                </Button>
                <Button variant="outline" onClick={closeModal}>
                  Close
                </Button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </section>
  )
}

export default Certificates

