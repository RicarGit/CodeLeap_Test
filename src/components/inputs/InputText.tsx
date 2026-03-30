import type { InputHTMLAttributes } from "react"

interface InputTextProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string
  customClass?: string
  error: string | undefined
}

export const InputText = ({ name, label, error, customClass, ...props }: InputTextProps) => {
  return (
    <div className="flex flex-col gap-2 text-black">
      <label className="text-[16px]" htmlFor={name}>{label}</label>
      <div className="relative">
        <input
          id={name}
          name={name}
          className={"w-full text-sm border border-[#777] rounded-lg pl-3 py-2 focus:outline-0 focus:border-[#7695EC] placeholder:text-[#CCC] " + customClass}
          type="text"
          {...props}
        />
        {error &&
          <p className="absolute -bottom-5 text-red-500 text-sm">{error}</p>
        }
      </div>
    </div>
  )
}