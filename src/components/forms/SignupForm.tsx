import { useNavigate } from "@tanstack/react-router"
import { InputText } from "../inputs/InputText"
import { Button } from "../Button"
import { useForm } from "@tanstack/react-form"
import { z } from 'zod'
import { toast } from "react-toastify"

const USER = z.object({
  username: z.literal("CodeLeap", "Invalid username")
})

const signupSchema = z.object({
  username: z.string().min(1, "username too short"),
})

export const SignupForm = () => {
  const navigate = useNavigate({ from: '/' })

  const { Field, handleSubmit, Subscribe, reset } = useForm({
    defaultValues: { username: '' },
    onSubmit: ({ value }) => {
      reset()
      toast.success(`Welcome ${value.username}`)
      navigate({ to: '/feed' })
    },
    validators: {
      onSubmit: USER,
      onChange: signupSchema
    }
  })

  return (
    <form
      className="flex flex-col gap-6"
      onSubmit={(e) => {
        e.preventDefault()
        handleSubmit()
      }}
    >
      {<Field name="username">
        {(field) => {
          const { errors, isTouched, isValid } = field.state.meta

          return (
            <InputText
              label="Please enter your username"
              name={field.name}
              value={field.state.value}
              placeholder="John doe"
              autoFocus
              onChange={(e) => field.handleChange(e.target.value)}
              error={(!isValid && isTouched) ? errors[0]?.message : ""}
            />
          )
        }}
      </Field>}

      <Subscribe selector={({ values, canSubmit }) => ({ values, canSubmit })}>
        {({ values, canSubmit }) => (
          <Button
            buttonStyle="primary"
            disabled={!canSubmit || !values.username}
          >
            ENTER
          </Button>
        )}
      </Subscribe>
    </form>
  )
}