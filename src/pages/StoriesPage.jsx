import Stories from '../sections/Stories'
import { EnquireCta } from '../sections/Contact'

export default function StoriesPage() {
  return (
    <>
      <Stories heading="h1" className="bg-ink pb-24 pt-32 md:pb-36 md:pt-40" />
      <EnquireCta />
    </>
  )
}
