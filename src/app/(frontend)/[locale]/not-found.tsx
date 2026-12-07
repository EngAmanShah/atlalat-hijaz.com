import { NotFoundView } from '@/components/NotFoundView'
import { getLabels } from '@/lib/data'

export default async function NotFound() {
  const [ar, en] = await Promise.all([getLabels('ar'), getLabels('en')])
  return <NotFoundView labels={{ ar, en }} />
}
