'use client'

import { useTheme } from 'next-themes'
import { useEffect, useState } from 'react'
import { SunIcon, MoonIcon } from '@heroicons/react/24/solid'

export default function ThemeToggle() {
  const { theme, setTheme } = useTheme()
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) return null

  return (
    <button
      onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
      aria-label="Toggle dark mode"
      className="transition-colors duration-300 cursor-pointer" 
    >
      {theme === 'dark' ? (
        <SunIcon className="h-4 w-4 text-white" />  
      ) : (
        <MoonIcon className="h-4 w-4 text-black" />  
      )}
    </button>
  )
}
