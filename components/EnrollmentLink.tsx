import { ArrowUpRightIcon } from '@heroicons/react/24/outline'

export function EnrollmentLink({ name, form }: { name: string; form: string }) {
  return (
    <a className="action" href={form} target="_blank" rel="noopener noreferrer">
      Inscrever-se no {name} <ArrowUpRightIcon />
    </a>
  )
}
