import { Link } from "@tanstack/react-router"

export const NotFound = () => {
  return (
    <div className="flex items-center justify-center h-screen text-black">
      <div className="flex items-center gap-6">
        <h1 className="text-9xl font-bold">404</h1>

        <div className="w-px h-16 bg-[#999]" />

        <div className="flex flex-col gap-2">
          <p className="text-2xl">This page could not be found.</p>

          <Link to=".." className="text-[#7695EC] hover:underline text-lg w-fit">
            Go back
          </Link>
        </div>
      </div>
    </div>
  )
}