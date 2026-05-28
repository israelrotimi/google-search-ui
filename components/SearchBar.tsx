"use client"
import { useRouter } from 'next/navigation'
import { useEffect, useState } from 'react'

const SearchBar = ({value}: { value?: string }) => {
  const [searchTerm, setSearchTerm] = useState("")
  const router = useRouter()
  const handleChange = (val: string) => {
    setSearchTerm(val)
  }
  const handleSearch = (search: string) => {
    const searchURI = encodeURIComponent(search)
    router.push(`/search/${searchURI}`)
  }
  useEffect(() => {
    value ? handleChange(value) : handleChange("")
  }, [])
  
  return (
    <div
      className="flex justify-center items-center gap-1 sm:gap-5 border border-black dark:border-slate-200 p-2 rounded-full max-w-[90vw]">

        {/* the standard google G is probably an svg. To be implemented */}
        <div className="flex items-center justify-center w-5">
          <p className="text-blue-500">G</p>
        </div>

        <input type="text" value={searchTerm} onChange={(e) => handleChange(e.target.value)} 
        onKeyUp={(e) => {e.key === "Enter" && handleSearch(searchTerm)}}
        className="w-[70vw] sm:w-[60vw] max-w-[450px] outline-none font-semibold font-sans dark:bg-background dark:text-white" />
        { searchTerm ? (
          <button onClick={() => handleSearch(searchTerm)} className="flex items-center justify-center w-5 font">
            {/* this search icon should be replaced with a dark mode neutral one */}
            <img src="/assets/icons/search.svg" alt="" />
          </button>
        ) : 
        (
          <button className="flex items-center justify-center w-5">
            <img src="/assets/icons/mike.svg" alt="" />
          </button>
        )}
        <button className="flex items-center justify-center w-5">
          <img src="/assets/icons/camera.svg" alt="" />
        </button>
      
        
    </div>
  )
}

export default SearchBar