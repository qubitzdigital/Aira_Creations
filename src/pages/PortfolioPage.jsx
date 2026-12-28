import Exhibition from '../sections/Exhibition'
import Films from '../sections/Films'
import { ContactBody, Finale } from '../sections/Contact'

export default function PortfolioPage() {
  return (
    <>
      <Exhibition full />
      <Films />
      <Finale />
      <ContactBody />
    </>
  )
}
