import { type FormHTMLAttributes } from "react"
import { Button } from "../Button"
import { InputText } from "../inputs/InputText"
import { InputTextArea } from "../inputs/InputTextArea"
import { useForm } from "@tanstack/react-form"
import { z } from 'zod'
import { useCreatePost, useUpdatePost } from "../../services/posts/posts.mutations"

interface PostFormProps extends FormHTMLAttributes<HTMLFormElement> {
  userId?: number
  isEditing?: boolean
  closeModal?: () => void
}

const postSchema = z.object({
  title: z.string().min(2, 'Title too short'),
  content: z.string().min(2, 'Content too short')
})

const username = 'CodeLeap'

export const PostForm = ({ userId, isEditing, closeModal }: PostFormProps) => {
  const createPost = useCreatePost()
  const updatePost = useUpdatePost()

  const { Field, Subscribe, handleSubmit, reset } = useForm({
    defaultValues: { title: '', content: '' },
    onSubmit: async ({ value }) => {
      if (!isEditing) {
        createPost.mutate({ username, ...value })
      }

      if (userId && isEditing && closeModal) {
        updatePost.mutate({ id: userId, data: value })
        closeModal()
      }

      reset()
    },
    validators: {
      onSubmit: postSchema,
      onChange: postSchema
    }
  })

  return (
    <form
      className="flex flex-col gap-6 text-black"
      onSubmit={(e) => {
        e.preventDefault()
        handleSubmit()
      }}
    >
      {<Field name="title">
        {(field) => {
          const { errors, isTouched, isValid } = field.state.meta

          return (
            <InputText
              label="Title"
              name={field.name}
              value={field.state.value}
              placeholder="Hello world"
              onChange={(e) => field.handleChange(e.target.value)}
              autoFocus
              required={!isEditing}
              error={(!isValid && isTouched) ? errors[0]?.message : ''}
            />
          )
        }}
      </Field>}

      {<Field name="content">
        {(field) => {
          const { errors, isTouched, isValid } = field.state.meta

          return (
            <InputTextArea
              label="Content"
              name={field.name}
              value={field.state.value}
              placeholder="Content here"
              onChange={(e) => field.handleChange(e.target.value)}
              rows={3}
              required={!isEditing}
              error={(!isValid && isTouched) ? errors[0]?.message : ''}
            />
          )
        }}
      </Field>}

      <Subscribe selector={({ values, canSubmit }) => ({ values, canSubmit })}>
        {({ values, canSubmit }) => (
          <>
            {isEditing ?
              <div className="flex gap-4 self-end">
                <Button type="button" onClick={closeModal} buttonStyle="default">
                  Cancel
                </Button>

                <Button buttonStyle="success" disabled={!values.content || !values.title || !canSubmit}>
                  Save
                </Button>
              </div>
              :
              <Button buttonStyle="primary" disabled={!values.content || !values.title || !canSubmit}>
                Create
              </Button>
            }
          </>
        )}
      </Subscribe >
    </form >
  )
}