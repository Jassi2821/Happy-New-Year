import { useState, useEffect, useRef } from "react"
import { motion } from "framer-motion"
import { Heart, MoveRight } from "lucide-react"

const message = `
नव वर्ष की हार्दिक शुभकामनाएँ।
भगवान आपको और आपके परिवारजनों को
धन, धान्य, स्वास्थ्य, ऐश्वर्य में
ख़ूब दिन दूना, रात चौगुनी तरक़्क़ी दे।

हमारे प्यार और लड़ाई-झगड़ों को
नए साल में नए रास्ते मिलें।

हँसी बनी रहे, नाराज़गी भी रहे,
बस हर बात के बाद
फिर से साथ होने की वजह मिले।
हम वही, तुम वही, बस बकवास नई।

चलो मिलकर कहते हैं,

2025 को सलाम—
कुछ ख़ुशियाँ, कुछ पैसे, कुछ आँसू दे कर टाल गया,
जीवन का इक और सुनहरा साल गया।
`

export default function MessageScreen({ onNext }) {
  const [currentText, setCurrentText] = useState("")
  const [showCursor, setShowCursor] = useState(true)
  const scrollRef = useRef(null)

  useEffect(() => {
    let index = 0
    const timer = setInterval(() => {
      if (index < message.length) {
        setCurrentText(message.slice(0, index + 1))
        index++

        if (scrollRef.current) {
          scrollRef.current.scrollTop = scrollRef.current.scrollHeight
        }
      } else {
        clearInterval(timer)
        setShowCursor(false)
      }
    }, 60) // typing speed

    return () => clearInterval(timer)
  }, [])

  return (
    <motion.div className="flex flex-col items-center justify-center p-2 relative">

      {/* Heading */}
      <motion.h2
        className="text-4xl md:text-5xl font-dancing-script text-zinc-50 font-semibold leading-tight mb-8 text-center"
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        Note for Lookamtupoora Poochi
        <Heart className="inline-block ml-2 mb-1 fill-pink-500 stroke-pink-500" size={32} />
      </motion.h2>

      {/* MESSAGE CARD */}
      <motion.div
        className="max-w-md text-left relative p-5 rounded-2xl bg-white/5 border border-pink-500/15 text-foreground shadow-[0_0_20px_rgba(0,0,0,0.25)] backdrop-blur-md overflow-hidden mb-8"
      >
        <div
          ref={scrollRef}
          className="max-h-[300px] overflow-y-auto whitespace-pre-line text-sm md:text-base leading-relaxed"
        >
          {currentText}
          {showCursor && <span className="animate-pulse">▌</span>}
        </div>
      </motion.div>

      {/* NEXT BUTTON — shows ONLY after typing complete */}
      {!showCursor && (
        <motion.button
          className="bg-linear-to-r from-pink-500 via-rose-500 to-pink-500 text-white px-10 py-4 text-lg rounded-full font-medium shadow-2xl hover:shadow-pink-500/25 transition-all flex items-center gap-2"
          onClick={onNext}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
        >
          <span>एक और बात...</span>
          <MoveRight size={18} className="fill-current" />
        </motion.button>
      )}

    </motion.div>
  )
}
