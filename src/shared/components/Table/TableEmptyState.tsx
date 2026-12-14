import './TableEmptyState.css'

export type EmptyIllustration = 'attendance' | 'members' | 'payments' | 'reports' | 'search' | 'users'

export function TableEmptyState({ illustration, message }: {
  illustration: EmptyIllustration
  message: string
}) {
  return (
    <div className="table-empty" role="status">
      <img src={`/empty/${illustration}.webp`} width="144" height="144" alt="" />
      <span>{message}</span>
    </div>
  )
}
