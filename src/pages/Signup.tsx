import { SignupForm } from "../components/forms/SignupForm"
import { ModalCard } from "../components/modals/ModalCard"
import { Title } from "../components/titles/Title"

export const Signup = () => {
  return (
    <main className='h-screen flex flex-col justify-center items-center'>
      <ModalCard cardWidth={"w-125"}>
        <Title>Welcome to CodeLeap network!</Title>
        <SignupForm />
      </ModalCard>
    </main>
  )
}