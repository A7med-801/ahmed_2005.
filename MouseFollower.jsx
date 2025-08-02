import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'

const MouseFollower = () => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })
  const [isVisible, setIsVisible] = useState(false)
  const robotRef = useRef(null)

  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePosition({ x: e.clientX, y: e.clientY })
      setIsVisible(true)
    }

    const handleMouseLeave = () => {
      setIsVisible(false)
    }

    window.addEventListener('mousemove', handleMouseMove)
    document.addEventListener('mouseleave', handleMouseLeave)

    return () => {
      window.removeEventListener('mousemove', handleMouseMove)
      document.removeEventListener('mouseleave', handleMouseLeave)
    }
  }, [])

  // Calculate eye positions based on mouse position
  const calculateEyePosition = (eyeX, eyeY) => {
    if (!robotRef.current) return { x: 0, y: 0 }
    
    const rect = robotRef.current.getBoundingClientRect()
    const robotCenterX = rect.left + rect.width / 2
    const robotCenterY = rect.top + rect.height / 2
    
    const angle = Math.atan2(
      mousePosition.y - (robotCenterY + eyeY),
      mousePosition.x - (robotCenterX + eyeX)
    )
    
    const distance = Math.min(3, Math.sqrt(
      Math.pow(mousePosition.x - (robotCenterX + eyeX), 2) +
      Math.pow(mousePosition.y - (robotCenterY + eyeY), 2)
    ) / 50)
    
    return {
      x: Math.cos(angle) * distance,
      y: Math.sin(angle) * distance
    }
  }

  const leftEyePos = calculateEyePosition(-8, -5)
  const rightEyePos = calculateEyePosition(8, -5)

  return (
    <motion.div
      ref={robotRef}
      className="fixed bottom-8 right-8 z-40 pointer-events-none"
      initial={{ scale: 0, opacity: 0 }}
      animate={{ 
        scale: isVisible ? 1 : 0.8, 
        opacity: isVisible ? 1 : 0.7,
        rotate: [0, 5, -5, 0]
      }}
      transition={{ 
        scale: { duration: 0.3 },
        opacity: { duration: 0.3 },
        rotate: { duration: 4, repeat: Infinity }
      }}
    >
      {/* Robot Body */}
      <div className="relative">
        {/* Main Body */}
        <div className="w-16 h-20 bg-gradient-to-b from-blue-500 to-blue-600 rounded-lg border-2 border-blue-400 shadow-lg">
          {/* Head */}
          <div className="absolute -top-6 left-1/2 transform -translate-x-1/2 w-12 h-12 bg-gradient-to-b from-blue-400 to-blue-500 rounded-full border-2 border-blue-300">
            {/* Eyes */}
            <div className="absolute top-2 left-2 w-3 h-3 bg-white rounded-full">
              <motion.div
                className="w-2 h-2 bg-black rounded-full"
                animate={{
                  x: leftEyePos.x,
                  y: leftEyePos.y
                }}
                transition={{ type: "spring", stiffness: 500, damping: 30 }}
              />
            </div>
            <div className="absolute top-2 right-2 w-3 h-3 bg-white rounded-full">
              <motion.div
                className="w-2 h-2 bg-black rounded-full"
                animate={{
                  x: rightEyePos.x,
                  y: rightEyePos.y
                }}
                transition={{ type: "spring", stiffness: 500, damping: 30 }}
              />
            </div>
            
            {/* Antenna */}
            <div className="absolute -top-2 left-1/2 transform -translate-x-1/2 w-1 h-3 bg-blue-300 rounded-full">
              <motion.div
                className="absolute -top-1 left-1/2 transform -translate-x-1/2 w-2 h-2 bg-red-500 rounded-full"
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
              />
            </div>
          </div>
          
          {/* Body Details */}
          <div className="absolute top-2 left-1/2 transform -translate-x-1/2 w-8 h-1 bg-blue-300 rounded-full" />
          <div className="absolute top-4 left-1/2 transform -translate-x-1/2 w-6 h-1 bg-blue-300 rounded-full" />
          <div className="absolute top-6 left-1/2 transform -translate-x-1/2 w-4 h-4 bg-blue-400 rounded border border-blue-300">
            <motion.div
              className="w-full h-full bg-gradient-to-r from-green-400 to-blue-400 rounded"
              animate={{ opacity: [0.5, 1, 0.5] }}
              transition={{ duration: 2, repeat: Infinity }}
            />
          </div>
          
          {/* Arms */}
          <motion.div
            className="absolute top-3 -left-3 w-2 h-8 bg-blue-500 rounded-full border border-blue-400"
            animate={{ rotate: [0, 10, -10, 0] }}
            transition={{ duration: 3, repeat: Infinity }}
          />
          <motion.div
            className="absolute top-3 -right-3 w-2 h-8 bg-blue-500 rounded-full border border-blue-400"
            animate={{ rotate: [0, -10, 10, 0] }}
            transition={{ duration: 3, repeat: Infinity, delay: 1.5 }}
          />
          
          {/* Legs */}
          <div className="absolute -bottom-4 left-2 w-2 h-6 bg-blue-500 rounded-full border border-blue-400" />
          <div className="absolute -bottom-4 right-2 w-2 h-6 bg-blue-500 rounded-full border border-blue-400" />
          
          {/* Feet */}
          <div className="absolute -bottom-6 left-1 w-4 h-2 bg-blue-600 rounded-full border border-blue-400" />
          <div className="absolute -bottom-6 right-1 w-4 h-2 bg-blue-600 rounded-full border border-blue-400" />
        </div>
        
        {/* Floating particles around robot */}
        {[...Array(4)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-blue-400 rounded-full"
            style={{
              top: `${10 + Math.sin(i * 90 * Math.PI / 180) * 30}px`,
              left: `${32 + Math.cos(i * 90 * Math.PI / 180) * 30}px`,
            }}
            animate={{
              y: [0, -5, 0],
              opacity: [0.3, 1, 0.3],
              scale: [0.5, 1, 0.5],
            }}
            transition={{
              duration: 2 + i * 0.3,
              repeat: Infinity,
              delay: i * 0.5,
            }}
          />
        ))}
      </div>
    </motion.div>
  )
}

export default MouseFollower

