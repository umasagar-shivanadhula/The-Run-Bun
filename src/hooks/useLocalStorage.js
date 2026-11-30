import { useEffect, useState } from 'react'

// useState laage, kani value refresh ayina browser lo untundi
export default function useLocalStorage(key, initialValue) {
  const [value, setValue] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem(key)) ?? initialValue
    } catch {
      return initialValue
    }
  })

  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(value))
    } catch {
      // storage block ayithe app aagakudadu
    }
  }, [key, value])

  return [value, setValue]
}
