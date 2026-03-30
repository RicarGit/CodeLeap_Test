import { PostForm } from "../forms/PostForm"
import { Modal } from "../modals/Modal"

interface EditModalProps {
  userId: number
  isOpen: boolean
  onClose: () => void
}

export const EditModal = ({ userId, isOpen, onClose }: EditModalProps) => {
  return (
    <Modal isOpen={isOpen} title="Edit item" >
      {<PostForm userId={userId} closeModal={onClose} isEditing />}
    </Modal>
  )
}