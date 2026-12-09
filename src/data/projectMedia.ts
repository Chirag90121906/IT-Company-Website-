export type ProjectMedia = {
  src: string
  srcSet: string
  width: number
  height: number
  alt: string
  position: string
}

const sizes = [480, 800, 1184]

function media(name: string, alt: string, position: string): ProjectMedia {
  return {
    src: `/images/projects/${name}-1184.webp`,
    srcSet: sizes.map((width) => `/images/projects/${name}-${width}.webp ${width}w`).join(', '),
    width: 1184,
    height: 888,
    alt,
    position,
  }
}

/**
 * Project photography is intentionally separate from the industry imagery.
 * Each image is a local, compressed 4:3 WebP with its own focal point.
 */
export const projectMedia: Record<string, ProjectMedia> = {
  'forma-finance': media(
    'forma-finance',
    'Private client meeting room with a city skyline at dusk and a closed portfolio on the table',
    '50% 55%',
  ),
  'terra-atlas': media(
    'terra-atlas',
    'Wind turbines and solar panels across green hills at golden hour',
    '55% 50%',
  ),
  'relay-works': media(
    'relay-works',
    'Modern distribution centre with conveyor lines, racking and a worker checking a handheld device',
    '50% 55%',
  ),
  'morrow-learning': media(
    'morrow-learning',
    'Students collaborating around a wooden table in a bright modern learning studio',
    '50% 45%',
  ),
  'soma-studio': media(
    'soma-studio',
    'Calm wellness studio with a wooden bench, linen curtains, ceramics and a large plant',
    '55% 55%',
  ),
  'northstar-care': media(
    'northstar-care',
    'Clinician in blue scrubs walking through a bright modern hospital corridor',
    '50% 50%',
  ),
}

export function getProjectMedia(slug: string): ProjectMedia {
  return projectMedia[slug] ?? projectMedia['northstar-care']
}
