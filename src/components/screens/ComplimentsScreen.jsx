import { motion, AnimatePresence } from "framer-motion"
import { useState } from "react"

const photos = [
  "/photos/1.jpg",
  "/photos/2.jpg",
  "/photos/3.jpg",
  "/photos/4.jpg",
  "/photos/5.jpg",
  "/photos/6.jpg",
]

export default function ComplimentsScreen({ onNext }) {
  const [index, setIndex] = useState(0)

  const nextPhoto = () => {
    if (index < photos.length - 1) {
      setIndex(index + 1)
    }
  }

  return (
    <div className="relative h-full w-full flex flex-col items-center justify-center text-center overflow-hidden">

      {/* TITLE */}
      <motion.h2
        className="text-2xl md:text-3xl text-white mb-6 font-medium "

        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
      >
        Some moments with you
      </motion.h2>

      {/* PHOTO FRAME */}
      <div className="relative w-[85%] max-w-sm aspect-[3/4]">
        <AnimatePresence>
          <motion.div
            key={index}
            onClick={nextPhoto}
            className="absolute inset-0 bg-white rounded-3xl shadow-2xl p-3 cursor-pointer"
            initial={{ scale: 0.95, opacity: 0, rotate: -2 }}
            animate={{ scale: 1, opacity: 1, rotate: 0 }}
            exit={{ scale: 0.9, opacity: 0 }}
            transition={{ duration: 0.35 }}
          >
            {/* IMAGE — FULLY VISIBLE */}
            <img
              src={photos[index]}
              alt=""
              className="w-full h-full object-contain rounded-2xl bg-black"
            />

            {/* fake caption bars */}
            <div className="mt-2 flex gap-2 justify-center">
              <span className="w-10 h-1 rounded bg-pink-300/70" />
              <span className="w-6 h-1 rounded bg-purple-300/70" />
              <span className="w-8 h-1 rounded bg-pink-300/70" />
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* HINT */}
      {index < photos.length - 1 && (
        <p className="mt-6 text-white/60 text-sm">
          Tap the photo to continue
        </p>
      )}

      {/* CONTINUE ONLY ON LAST PHOTO */}
      {index === photos.length - 1 && (
        <motion.button
          onClick={onNext}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mt-8 text-white tracking-widest text-sm hover:text-white/80 transition"
        >
          Aage Chalo... &gt;
        </motion.button>
      )}

    </div>
  )
}
