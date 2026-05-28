"use client"
import { useEffect, useState } from 'react'

const SearchBar = ({value}: { value?: string }) => {
  const [searchTerm, setSearchTerm] = useState("")
  const handleChange = (val: string) => {
    setSearchTerm(val)
  }
  useEffect(() => {
    value ? handleChange(value) : handleChange("")
  }, [])
  return (
    <div
      className="flex justify-center items-center gap-1 sm:gap-5 border border-black p-2 rounded-full max-w-[90vw]">
        <div className="flex items-center justify-center w-5">
          <img src="/assets/icons/search.svg" alt="" />
        </div>
        <input type="text" value={searchTerm} onChange={(e) => handleChange(e.target.value)}
        className="w-[70vw] sm:w-[60vw] max-w-[450px] outline-none font-semibold font-sans" />
        <button className="flex items-center justify-center w-5">
          <img src="/assets/icons/mike.svg" alt="" />
        </button>
        <button className="flex items-center justify-center w-5">
          <img src="/assets/icons/camera.svg" alt="" />
        </button>
    </div>
  )
}

export default SearchBar