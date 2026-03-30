import type { ReactNode } from "react"
import { SubTitle } from "../titles/SubTitle"

export interface ModalCardProps {
  title?: string
  cardWidth: "w-125" | "w-165"
  children: ReactNode
}

export const ModalCard = ({ title, cardWidth, children }: ModalCardProps) => {
  return (
    <div className={"p-6 border flex flex-col bg-white gap-6 border-[#999] rounded-2xl " + cardWidth}>
      {title && <SubTitle>{title}</SubTitle>}
      {children}
    </div>
  )
}