import { createFileRoute } from '@tanstack/react-router'
import { Signup } from '../pages/Signup'

export const Route = createFileRoute('/')({
  component: SignupPage,
  head: () => ({
    meta: [{ title: "Signup" }]
  })
})

function SignupPage() {
  return <Signup />
}
