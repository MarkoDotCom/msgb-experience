export interface WorkExperience {
  company: string
  title: string
  startDate: string
  endDate: string | null
  isCurrent: boolean
  description: string
  location: string
}

export interface WorkExperienceEntry extends WorkExperience {
  id: string
}

export type WorkExperienceErrors = Partial<Record<keyof WorkExperience, string>>

export const EMPTY_EXPERIENCE: WorkExperience = {
  company: '',
  title: '',
  startDate: '',
  endDate: null,
  isCurrent: false,
  description: '',
  location: '',
}
