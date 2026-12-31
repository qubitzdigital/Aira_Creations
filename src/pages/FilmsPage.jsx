import Films from '../sections/Films'
import Reels from '../sections/Reels'
import { EnquireCta } from '../sections/Contact'

export default function FilmsPage() {
  return (
    <div className="bg-ink">
      <div className="pt-32 md:pt-40">
        <Films />
      </div>
      <Reels />
      <EnquireCta />
    </div>
  )
}
