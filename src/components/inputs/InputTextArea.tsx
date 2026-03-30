import type { TextareaHTMLAttributes } from "react"

interface InputTextAreaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label: string
  customClass?: string
  error: string | undefined
}

export const InputTextArea = ({ label, customClass, error, ...props }: InputTextAreaProps) => {
  const lowerCaseLabel = label.toLocaleLowerCase()

  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={lowerCaseLabel}>{label}</label>
      <div className="relative">
        <textarea
          id={lowerCaseLabel}
          name={lowerCaseLabel}
          className={"w-full text-sm border border-[#777] rounded-lg pl-3 py-2 focus:outline-0 focus:border-[#7695EC] resize-none placeholder:text-[#CCC] " + customClass}
          {...props}
        >
        </textarea>
        {error &&
          <p className="absolute -bottom-5 text-red-500 text-sm">{error}</p>
        }
      </div>
    </div>
  )
}