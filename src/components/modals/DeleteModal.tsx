import { Modal } from "./Modal"
import { Button } from "../Button"

interface DeleteModalProps {
  isOpen: boolean
  onDelete: () => void
  onClose: () => void
}

export const DeleteModal = ({ isOpen, onDelete, onClose }: DeleteModalProps) => {
  return (
    <Modal isOpen={isOpen} title="Are you sure you want to delete this item?" cardWidth="w-165">
      <div className="flex gap-4 self-end mt-4">
        <Button onClick={onClose} buttonStyle="default">Cancel</Button>
        <Button onClick={onDelete} buttonStyle="danger">Delete</Button>
      </div>
    </Modal>
  )
}