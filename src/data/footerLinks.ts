export type LegalLink = {
  label: string
  to: string
}

export type SocialIcon = 'facebook' | 'youtube' | 'x' | 'instagram' | 'linkedin'

export type SocialLink = {
  label: string
  href: string
  icon: SocialIcon
}

export const legalLinks: LegalLink[] = [
  { label: 'Privacy Policy', to: '/privacy' },
  { label: 'Cookie Policy', to: '/cookie-policy' },
  { label: 'Accessibility Statement', to: '/accessibility' },
  { label: 'Disclaimer', to: '/disclaimer' },
  { label: 'Security Policy', to: '/security' },
  { label: 'Terms & Conditions', to: '/terms' },
]

/* Aetheron has no real social profiles; these are clearly labelled placeholders. */
export const socialLinks: SocialLink[] = [
  { label: 'Facebook', href: 'https://example.com/aetheron/facebook', icon: 'facebook' },
  { label: 'YouTube', href: 'https://example.com/aetheron/youtube', icon: 'youtube' },
  { label: 'X (Twitter)', href: 'https://example.com/aetheron/x', icon: 'x' },
  { label: 'Instagram', href: 'https://example.com/aetheron/instagram', icon: 'instagram' },
  { label: 'LinkedIn', href: 'https://example.com/aetheron/linkedin', icon: 'linkedin' },
]
