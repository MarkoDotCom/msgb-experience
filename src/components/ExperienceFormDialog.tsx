import { useState } from 'react'
import Dialog from '@mui/material/Dialog'
import DialogTitle from '@mui/material/DialogTitle'
import DialogContent from '@mui/material/DialogContent'
import DialogActions from '@mui/material/DialogActions'
import Button from '@mui/material/Button'
import TextField from '@mui/material/TextField'
import Stack from '@mui/material/Stack'
import FormControlLabel from '@mui/material/FormControlLabel'
import Checkbox from '@mui/material/Checkbox'
import {
  type WorkExperience,
  type WorkExperienceEntry,
  type WorkExperienceErrors,
  EMPTY_EXPERIENCE,
} from '@/types/experience'

interface Props {
  open: boolean
  initialData: WorkExperienceEntry | null
  onSave: (data: WorkExperience) => void
  onClose: () => void
}

interface FormContentProps {
  initialData: WorkExperienceEntry | null
  onSave: (data: WorkExperience) => void
  onClose: () => void
}

function validate(data: WorkExperience): WorkExperienceErrors {
  const errors: WorkExperienceErrors = {}
  if (!data.company.trim()) errors.company = 'Company name is required'
  if (!data.title.trim()) errors.title = 'Job title is required'
  if (!data.startDate.trim()) errors.startDate = 'Start date is required'
  return errors
}

function ExperienceFormContent({ initialData, onSave, onClose }: FormContentProps) {
  const [form, setForm] = useState<WorkExperience>(
    initialData ? { ...initialData } : { ...EMPTY_EXPERIENCE },
  )
  const [errors, setErrors] = useState<WorkExperienceErrors>({})

  function handleChange(field: keyof WorkExperience, value: string | boolean | null) {
    setForm((prev) => ({ ...prev, [field]: value }))
    if (errors[field as keyof WorkExperienceErrors]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }))
    }
  }

  function handleCurrentChange(checked: boolean) {
    setForm((prev) => ({ ...prev, isCurrent: checked, endDate: checked ? null : '' }))
  }

  function handleSave() {
    const newErrors = validate(form)
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors)
      return
    }
    onSave(form)
  }

  return (
    <>
      <DialogContent>
        <Stack spacing={2} sx={{ mt: 1 }}>
          <TextField
            label="Company name"
            value={form.company}
            onChange={(e) => handleChange('company', e.target.value)}
            error={!!errors.company}
            helperText={errors.company}
            required
            fullWidth
          />
          <TextField
            label="Job title"
            value={form.title}
            onChange={(e) => handleChange('title', e.target.value)}
            error={!!errors.title}
            helperText={errors.title}
            required
            fullWidth
          />
          <TextField
            label="Location"
            value={form.location}
            onChange={(e) => handleChange('location', e.target.value)}
            fullWidth
          />
          <TextField
            label="Start date"
            type="month"
            value={form.startDate}
            onChange={(e) => handleChange('startDate', e.target.value)}
            error={!!errors.startDate}
            helperText={errors.startDate}
            required
            fullWidth
            slotProps={{ inputLabel: { shrink: true } }}
          />
          <FormControlLabel
            control={
              <Checkbox
                checked={form.isCurrent}
                onChange={(e) => handleCurrentChange(e.target.checked)}
              />
            }
            label="This is my current job"
          />
          {!form.isCurrent && (
            <TextField
              label="End date"
              type="month"
              value={form.endDate ?? ''}
              onChange={(e) => handleChange('endDate', e.target.value || null)}
              fullWidth
              slotProps={{ inputLabel: { shrink: true } }}
            />
          )}
          <TextField
            label="Description / achievements"
            value={form.description}
            onChange={(e) => handleChange('description', e.target.value)}
            multiline
            rows={4}
            fullWidth
          />
        </Stack>
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose}>Cancel</Button>
        <Button onClick={handleSave} variant="contained">
          Save
        </Button>
      </DialogActions>
    </>
  )
}

export default function ExperienceFormDialog({ open, initialData, onSave, onClose }: Props) {
  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth="sm">
      <DialogTitle>{initialData ? 'Edit Experience' : 'Add Experience'}</DialogTitle>
      <ExperienceFormContent
        key={open ? (initialData?.id ?? 'new') : 'closed'}
        initialData={initialData}
        onSave={onSave}
        onClose={onClose}
      />
    </Dialog>
  )
}
