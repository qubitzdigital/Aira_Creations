import Exhibition from '../sections/Exhibition'
import Films from '../sections/Films'
import { EnquireCta } from '../sections/Contact'

export default function PortfolioPage() {
  return (
    <>
      <Exhibition full />
      <Films />
      <EnquireCta />
    </>
  )
}
