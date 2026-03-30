import { createFileRoute } from '@tanstack/react-router'
import { MainFeed } from '../../pages/MainFeed'

export const Route = createFileRoute('/feed/')({
  component: FeedPage,
  head: () => ({ meta: [{ title: 'Feed' }] })
})

function FeedPage() {
  return <MainFeed />
}
