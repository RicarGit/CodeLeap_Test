import { PostForm } from '../components/forms/PostForm'
import { Title } from '../components/titles/Title'
import { Post } from '../components/Post'
import { usePosts } from '../services/posts/posts.queries'
import { useEffect, useRef } from 'react'

export const MainFeed = () => {
  const { data, isPending, error, fetchNextPage, isFetchingNextPage, hasNextPage } = usePosts()
  const observerRef = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting && hasNextPage && !isFetchingNextPage) {
        fetchNextPage()
      }
    }, { rootMargin: '300px' })

    const currentRef = observerRef.current
    if (currentRef) observer.observe(currentRef)

    return () => observer.disconnect()
  }, [hasNextPage, fetchNextPage, isFetchingNextPage])

  return (
    <>
      <header className="max-w-200 fixed w-full z-20 bg-[#7695EC] p-7">
        <Title color='white'>CodeLeap Network</Title>
      </header>

      <main className="bg-white h-full p-6 flex flex-col pt-25.5 gap-6">
        <div className="p-6 border flex flex-col gap-6 border-[#999] rounded-2xl">
          <PostForm />
        </div>

        {isPending && <span className='text-center text-xl text-black font-bold'>Loading posts...</span>}

        {data && (data.pages.length > 0) &&
          data.pages.map((page) => (
            page.results.map(({ id, username, title, content, created_datetime }) =>
              <Post key={id} user_id={id} username={username} title={title} content={content} created_datetime={created_datetime} />
            )
          ))
        }

        <div ref={observerRef} className='w-full h-10 flex justify-center items-center'>
          {!isPending &&
            <p className='text-xl text-black font-bold'>{hasNextPage ? 'Loading more posts...' : 'No more posts to load.'}</p>
          }
        </div>

        {error && <span className='text-center text-2xl font-black text-red-500'>{error.message}</span>}
      </main>
    </>
  )
}