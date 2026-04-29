import Stack from '@mui/material/Stack'
import { type WorkExperienceEntry } from '@/types/experience'
import ExperienceCard from '@/components/ExperienceCard'
import EmptyState from '@/components/EmptyState'

interface Props {
  entries: WorkExperienceEntry[]
  onEdit: (entry: WorkExperienceEntry) => void
  onDelete: (id: string) => void
  onAdd?: () => void
}

export default function ExperienceList({ entries, onEdit, onDelete, onAdd }: Props) {
  if (entries.length === 0) {
    return <EmptyState onAdd={onAdd} />
  }

  return (
    <Stack spacing={2}>
      {entries.map((entry) => (
        <ExperienceCard
          key={entry.id}
          entry={entry}
          onEdit={onEdit}
          onDelete={onDelete}
        />
      ))}
    </Stack>
  )
}
