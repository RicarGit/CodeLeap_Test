import type { ButtonHTMLAttributes } from "react"

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: string
  customClass?: string
  buttonStyle: 'primary' | 'success' | 'danger' | 'default'
}

export const Button = ({ children, buttonStyle, customClass, ...props }: ButtonProps) => {
  const buttonStyles = {
    primary: "bg-[#7695EC] text-white disabled:bg-gray-400 disabled:cursor-default",
    success: "bg-[#47B960] text-white disabled:bg-gray-400 disabled:cursor-default",
    danger: "bg-[#FF5151] text-white",
    default: "bg-white text-black ring-1 ring-black ring-inset"
  }

  return (
    <button
      className={`font-bold rounded-lg w-30 px-8 py-2 self-end cursor-pointer truncate ${buttonStyles[buttonStyle]} ` + customClass}
      {...props}
    >
      {children}
    </button>
  )
}