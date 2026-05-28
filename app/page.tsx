import Header from "@/components/Header"
import SearchBar from "@/components/SearchBar"


export default function Home() {

  return (
    <div
    className="flex flex-col items-center justify-center gap-10
    w-full min-h-screen">
      <Header />
      <SearchBar />
    </div>
  )
}
