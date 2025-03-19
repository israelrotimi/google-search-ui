import SearchBar from "@/components/SearchBar";


export default function RootLayout({
    children,
  }: Readonly<{
    children: React.ReactNode;
  }>) {

  return (
    <div
    className="flex flex-col items-center justify-center gap-10
    w-full min-h-screen">
      <h1 
      className="text-4xl sm:text-8xl ">
        {[
          { color: "text-red-500", text: "G" },
          { color: "text-blue-500", text: "O" },
          { color: "text-green-500", text: "O" },
          { color: "text-yellow-500", text: "G" },
          { color: "text-red-500", text: "L" },
          { color: "text-blue-500", text: "E" },
        ].map(({color, text}, index) => {
          return (
            <span key={index}
              className={color}>
                {text}
            </span>
          )
        })}
      </h1>
      <SearchBar />
      <div
      >{children}</div>
    </div>
  )
}
