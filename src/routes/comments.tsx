import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/comments')({
  component: CommentsComponent,
})

function CommentsComponent() {
  return <div>Comments go here</div>
}
