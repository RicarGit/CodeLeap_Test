interface SubTitleProps {
  children: string
  color?: "white" | "black"
}

export const SubTitle = ({ children, color = "black" }: SubTitleProps) => {
  const colors = {
    white: "text-white",
    black: "text-black"
  }

  return (
    <h2 className={`text-[22px] font-bold ${colors[color]}`}>
      {children}
    </h2>
  )
}