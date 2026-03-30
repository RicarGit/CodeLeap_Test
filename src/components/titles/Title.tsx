interface TitleProps {
  children: string
  color?: "white" | "black"
}

export const Title = ({ children, color = "black" }: TitleProps) => {
  const colors = {
    white: "text-white",
    black: "text-black"
  }

  return (
    <h1 className={`text-[22px] font-bold ${colors[color]}`}>
      {children}
    </h1>
  )
}