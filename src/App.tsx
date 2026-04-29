import { useState } from 'react'
import AppBar from '@mui/material/AppBar'
import Toolbar from '@mui/material/Toolbar'
import Typography from '@mui/material/Typography'
import Button from '@mui/material/Button'
import Container from '@mui/material/Container'
import Box from '@mui/material/Box'
import AddIcon from '@mui/icons-material/Add'
import { type WorkExperience, type WorkExperienceEntry } from '@/types/experience'
import ExperienceList from '@/components/ExperienceList'
import ExperienceFormDialog from '@/components/ExperienceFormDialog'

export default function App() {
  const [entries, setEntries] = useState<WorkExperienceEntry[]>([])
  const [dialogOpen, setDialogOpen] = useState(false)
  const [editingEntry, setEditingEntry] = useState<WorkExperienceEntry | null>(null)

  function handleOpenAdd() {
    setEditingEntry(null)
    setDialogOpen(true)
  }

  function handleOpenEdit(entry: WorkExperienceEntry) {
    setEditingEntry(entry)
    setDialogOpen(true)
  }

  function handleCloseDialog() {
    setDialogOpen(false)
    setEditingEntry(null)
  }

  function handleSave(data: WorkExperience) {
    if (editingEntry) {
      setEntries((prev) =>
        prev.map((e) => (e.id === editingEntry.id ? { ...data, id: editingEntry.id } : e)),
      )
    } else {
      setEntries((prev) => [...prev, { ...data, id: crypto.randomUUID() }])
    }
    handleCloseDialog()
  }

  function handleDelete(id: string) {
    setEntries((prev) => prev.filter((e) => e.id !== id))
  }

  return (
    <>
      <AppBar position="static">
        <Toolbar>
          <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
            Work Experience
          </Typography>
          <Button color="inherit" startIcon={<AddIcon />} onClick={handleOpenAdd}>
            Add Experience
          </Button>
        </Toolbar>
      </AppBar>

      <Container maxWidth="md">
        <Box sx={{ py: 4 }}>
          <ExperienceList
            entries={entries}
            onEdit={handleOpenEdit}
            onDelete={handleDelete}
            onAdd={handleOpenAdd}
          />
        </Box>
      </Container>

      <ExperienceFormDialog
        open={dialogOpen}
        initialData={editingEntry}
        onSave={handleSave}
        onClose={handleCloseDialog}
      />
    </>
  )
}
