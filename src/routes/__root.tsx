import { Outlet, createRootRoute, HeadContent } from '@tanstack/react-router'
import { useEffect, useRef, useState } from 'react'

const RootLayout = () => {
  const [scrollToTop, setScrollToTop] = useState(false)
  const sentinel = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting) {
        setScrollToTop(false)
      } else {
        setScrollToTop(true)
      }
    })

    const currentRef = sentinel.current
    if (currentRef) observer.observe(currentRef)

    return () => observer.disconnect()
  }, [])

  return (
    <>
      <HeadContent />
      <div id='top-scroll' className="max-w-200 mx-auto">
        <Outlet />
      </div>

      <div ref={sentinel} className='h-1 absolute bottom-0 invisible'></div>
      <a
        href='#top-scroll'
        className={`text-white size-12 rounded p-2 text-center font-bold bg-[#7695EC] fixed right-10 bottom-10 transition-opacity ${scrollToTop ? 'opacity-100' : 'opacity-0'}`}>
        To Top
      </a>
    </>
  )
}

export const Route = createRootRoute({
  component: RootLayout,
})