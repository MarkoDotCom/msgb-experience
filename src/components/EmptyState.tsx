import Box from '@mui/material/Box'
import Typography from '@mui/material/Typography'
import Button from '@mui/material/Button'
import WorkOutlinedIcon from '@mui/icons-material/WorkOutlined'

interface Props {
  onAdd?: () => void
}

export default function EmptyState({ onAdd }: Props) {
  return (
    <Box
      sx={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 2,
        py: 10,
      }}
    >
      <WorkOutlinedIcon sx={{ fontSize: 72, color: 'text.disabled' }} />
      <Typography variant="h6" color="text.secondary">
        No experience entries yet
      </Typography>
      <Typography variant="body2" color="text.disabled">
        Click "Add Experience" to get started
      </Typography>
      {onAdd && (
        <Button variant="outlined" onClick={onAdd}>
          Add your first entry
        </Button>
      )}
    </Box>
  )
}
