const Header = () => {
  return (
    <h1 
      className="text-4xl sm:text-6xl md:text-8xl mt-4">
        {[
          { color: "text-blue-500", text: "G" },
          { color: "text-red-500", text: "O" },
          { color: "text-yellow-500", text: "O" },
          { color: "text-blue-500", text: "G" },
          { color: "text-green-500", text: "L" },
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
  )
}

export default Header