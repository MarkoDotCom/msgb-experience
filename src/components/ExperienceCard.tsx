import Card from '@mui/material/Card'
import CardContent from '@mui/material/CardContent'
import CardActions from '@mui/material/CardActions'
import Typography from '@mui/material/Typography'
import IconButton from '@mui/material/IconButton'
import Chip from '@mui/material/Chip'
import Box from '@mui/material/Box'
import EditIcon from '@mui/icons-material/Edit'
import DeleteIcon from '@mui/icons-material/Delete'
import LocationOnIcon from '@mui/icons-material/LocationOn'
import CalendarMonthIcon from '@mui/icons-material/CalendarMonth'
import { type WorkExperienceEntry } from '@/types/experience'
import { formatDateRange } from '@/utils/dateHelpers'

interface Props {
  entry: WorkExperienceEntry
  onEdit: (entry: WorkExperienceEntry) => void
  onDelete: (id: string) => void
}

export default function ExperienceCard({ entry, onEdit, onDelete }: Props) {
  return (
    <Card variant="outlined">
      <CardContent>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 0.5 }}>
          <Typography variant="h6" component="div">
            {entry.company}
          </Typography>
          {entry.isCurrent && (
            <Chip label="Current" color="success" size="small" />
          )}
        </Box>
        <Typography variant="subtitle2" color="primary" gutterBottom>
          {entry.title}
        </Typography>
        {entry.location && (
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5, mb: 0.5 }}>
            <LocationOnIcon sx={{ fontSize: 16, color: 'text.secondary' }} />
            <Typography variant="body2" color="text.secondary">
              {entry.location}
            </Typography>
          </Box>
        )}
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5, mb: 1 }}>
          <CalendarMonthIcon sx={{ fontSize: 16, color: 'text.secondary' }} />
          <Typography variant="body2" color="text.secondary">
            {formatDateRange(entry.startDate, entry.endDate, entry.isCurrent)}
          </Typography>
        </Box>
        {entry.description && (
          <Typography variant="body2" sx={{ whiteSpace: 'pre-wrap' }}>
            {entry.description}
          </Typography>
        )}
      </CardContent>
      <CardActions sx={{ justifyContent: 'flex-end', pt: 0 }}>
        <IconButton size="small" onClick={() => onEdit(entry)} aria-label="Edit">
          <EditIcon fontSize="small" />
        </IconButton>
        <IconButton size="small" onClick={() => onDelete(entry.id)} aria-label="Delete" color="error">
          <DeleteIcon fontSize="small" />
        </IconButton>
      </CardActions>
    </Card>
  )
}
