import { z } from 'zod'

export const enquirySchema = z.object({
  name: z.string().trim().min(2, 'Enter at least two characters.'),
  email: z.string().trim().email('Enter a valid email address.'),
  company: z.string().trim().max(160, 'Keep this under 160 characters.').optional(),
  service: z.string().min(1, 'Choose an area of interest.'),
  budget: z.string().min(1, 'Choose a budget range.'),
  timeline: z.string().min(1, 'Choose an indicative timeline.'),
  details: z.string().trim().min(10, 'Add at least 10 characters about your project.'),
  website: z.string().max(200).optional(),
})
export const newsletterSchema = z.object({ email: z.string().trim().email('Enter a valid email address.') })
export const applicationSchema = z.object({
  name: z.string().trim().min(2, 'Enter at least two characters.'),
  email: z.string().trim().email('Enter a valid email address.'),
  note: z.string().trim().min(10, 'Add at least 10 characters.'),
})
export type EnquiryValues = z.infer<typeof enquirySchema>
export type ApplicationValues = z.infer<typeof applicationSchema>
