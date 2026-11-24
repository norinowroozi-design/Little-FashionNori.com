"use client"
import {motion} from 'framer-motion'

export default function Button() {
  return (
    <div>
     <motion.h1
     animate={{y: 100, color: "red", }}
     transition={{duration: 2}}
     >
        Aman
     </motion.h1>
    </div>
  )
}
