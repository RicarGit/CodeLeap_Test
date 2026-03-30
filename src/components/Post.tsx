import editIcon from '../assets/bx_bx-edit.svg'
import deleteIcon from '../assets/ic_baseline-delete-forever.svg'
import { SubTitle } from "./titles/SubTitle"
import { useCallback, useState } from "react"
import { DeleteModal } from "./modals/DeleteModal"
import { EditModal } from "./modals/EditModal"
import { formatDistanceToNowStrict } from "date-fns"
import { Link } from "@tanstack/react-router"
import { useDeletePost } from '../services/posts/posts.mutations'
import { z } from 'zod'

const LOGGED_USER = "CodeLeap"

export const postSchema = z.object({
  user_id: z.number(),
  username: z.string(),
  title: z.string(),
  content: z.string(),
  created_datetime: z.string()
})

type Post = z.infer<typeof postSchema>

type ModalType = 'edit' | 'delete'

const initialState = {
  edit: false,
  delete: false
}

export const Post = ({ user_id, username, title, content, created_datetime }: Post) => {
  const [activeModal, setActiveModal] = useState(initialState)
  const deletePost = useDeletePost()
  const formatedDatetimeDiff = formatDistanceToNowStrict(new Date(created_datetime), { addSuffix: true })

  const handleActiveModal = (type: ModalType) => {
    setActiveModal({ edit: type === 'edit', delete: type === 'delete' })
  }

  const handleCloseModal = useCallback(() => {
    setActiveModal(initialState)
  }, [])


  return (
    <>
      <EditModal userId={user_id} isOpen={activeModal.edit} onClose={handleCloseModal} />
      <DeleteModal isOpen={activeModal.delete} onClose={handleCloseModal} onDelete={() => deletePost.mutate(user_id)} />

      <div className="flex flex-col">
        <div className="relative flex items-center bg-[#7695EC] p-6 rounded-t-2xl">
          <SubTitle color='white'>{title}</SubTitle>

          {(LOGGED_USER === username) &&
            <div className="flex gap-6 absolute right-6">
              <img className='cursor-pointer' src={deleteIcon} alt="delete" onClick={() => handleActiveModal('delete')} />
              <img className='cursor-pointer' src={editIcon} alt="edit" onClick={() => handleActiveModal('edit')} />
            </div>
          }
        </div>

        <div className="flex flex-col gap-4 border-x border-b border-[#999] rounded-b-2xl p-6 text-[18px]">
          <div className="flex justify-between text-[#777]">
            <Link to="." className="font-bold">{`@${username}`}</Link>
            <p>{formatedDatetimeDiff}</p>
          </div>

          <p className="whitespace-pre-line leading-[1.15] text-black">
            {content}
          </p>
        </div>
      </div>
    </>
  )
}