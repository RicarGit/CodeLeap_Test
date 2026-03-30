import { type ReactNode } from "react"
import { ModalCard } from "./ModalCard"

interface ModalProps {
  isOpen: boolean
  title: string
  cardWidth?: "w-125" | "w-165"
  children: ReactNode
}

export const Modal = ({ isOpen, title, cardWidth = 'w-165', children }: ModalProps) => {
  return (
    <>
      {isOpen &&
        <div className="fixed flex h-screen w-screen top-0 right-0 z-50 bg-[#777]/80 justify-center items-center">
          <ModalCard title={title} cardWidth={cardWidth}>
            {children}
          </ModalCard>
        </div>
      }
    </>
  )
}