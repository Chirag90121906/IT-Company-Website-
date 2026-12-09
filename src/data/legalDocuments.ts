export type LegalSection = {
  heading: string
  paragraphs: string[]
}

export type LegalDocument = {
  slug: string
  number: string
  title: string
  em: string
  heading: string
  heroCopy: string
  intro: string
  sections: LegalSection[]
}

export const legalDocuments: Record<string, LegalDocument> = {
  'cookie-policy': {
    slug: 'cookie-policy',
    number: '09 / INFORMATION',
    title: 'Cookies in',
    em: 'plain language.',
    heading: 'Cookie policy',
    heroCopy:
      'This is a fictional demonstration website. The following notes explain what the demo stores in your browser.',
    intro:
      'Aetheron is a front-end demonstration. No cookie consent platform, analytics provider or advertising network is configured, and no information is sent to a server.',
    sections: [
      {
        heading: 'What this site stores',
        paragraphs: [
          'The site uses browser session storage for a single flag that remembers whether the introductory animation has already played during this browsing session.',
          'Optional cookie preferences chosen in the footer are saved in local storage in your browser. They are never transmitted anywhere.',
        ],
      },
      {
        heading: 'No tracking or advertising',
        paragraphs: [
          'No analytics, advertising, profiling or cross-site tracking scripts are loaded. The demonstration does not set third-party cookies.',
          'The typography stylesheet requests fonts from Google Fonts, so your browser may connect to that provider when fonts load.',
        ],
      },
      {
        heading: 'Managing your choices',
        paragraphs: [
          'Use “Customize Cookies” in the footer to review and save optional preferences at any time. You can also clear site data through your browser settings.',
          'Because this is a demonstration, no cookie banner is displayed and no consent record is sent to Aetheron.',
        ],
      },
    ],
  },
  accessibility: {
    slug: 'accessibility',
    number: '10 / INFORMATION',
    title: 'Accessibility',
    em: 'by intent.',
    heading: 'Accessibility statement',
    heroCopy:
      'Aetheron is a demonstration website. This statement describes the accessibility intentions behind the build.',
    intro:
      'The demonstration is built with semantic landmarks, keyboard-operable navigation, visible focus states and text alternatives for meaningful imagery. It is not a certified accessibility audit.',
    sections: [
      {
        heading: 'What has been considered',
        paragraphs: [
          'Pages use landmark regions, one main heading per page and labelled navigation. Interactive elements are reachable and operable with a keyboard.',
          'Focus states are visible, form fields have labels, and social media icons carry accessible names. Motion is reduced when your operating system requests it.',
        ],
      },
      {
        heading: 'Known limitations',
        paragraphs: [
          'This is a fictional demonstration rather than a production service. It has not been tested with a full range of assistive technologies or against a formal conformance standard.',
          'Content is illustrative and some visual treatments are decorative. If you encounter a barrier, treat it as feedback for the demonstration rather than a supported service request.',
        ],
      },
      {
        heading: 'Contact',
        paragraphs: [
          'Aetheron is a fictional brand, so no accessibility inbox or support process exists. A real deployment would publish a monitored contact route and an issue-reporting process here.',
        ],
      },
    ],
  },
  disclaimer: {
    slug: 'disclaimer',
    number: '11 / INFORMATION',
    title: 'A demonstration,',
    em: 'not an offer.',
    heading: 'Disclaimer',
    heroCopy:
      'This website is a fictional design and development demonstration. Nothing on it is a real commercial representation.',
    intro:
      'Aetheron is a fictional brand created for demonstration purposes. Company details, services, roles, projects, regions and figures are illustrative sample content.',
    sections: [
      {
        heading: 'No professional advice',
        paragraphs: [
          'Content on this site is not professional, technical, financial, legal or security advice, and should not be relied on for decisions.',
          'Case studies, testimonials and figures are fictional and do not describe real client engagements or verified outcomes.',
        ],
      },
      {
        heading: 'No warranty',
        paragraphs: [
          'The demonstration is provided as-is, without warranties of any kind. Features, copy and visuals may change or be removed at any time.',
          'Links to external destinations are illustrative and are not endorsements of those destinations.',
        ],
      },
      {
        heading: 'Third-party references',
        paragraphs: [
          'Any resemblance to real organisations, products or people is coincidental. Brand names referenced in the demonstration belong to their respective owners.',
        ],
      },
    ],
  },
  security: {
    slug: 'security',
    number: '12 / INFORMATION',
    title: 'Security',
    em: 'in scope.',
    heading: 'Security policy',
    heroCopy:
      'This is a static front-end demonstration. The notes below describe what that means for security reporting.',
    intro:
      'Aetheron operates no production systems, user accounts, payments or data services as part of this demonstration. Nothing entered into its forms is transmitted to a server.',
    sections: [
      {
        heading: 'What is in scope',
        paragraphs: [
          'The demonstration is served as static files. Its forms validate in the browser only, and the newsletter form shows a local preview message instead of subscribing anyone.',
          'No credentials, API keys or customer data are stored in the project.',
        ],
      },
      {
        heading: 'Reporting a concern',
        paragraphs: [
          'Aetheron is a fictional brand, so no real security contact or disclosure programme exists. A production deployment would publish a monitored reporting route here.',
          'Please do not send confidential information to any address shown on this demonstration site.',
        ],
      },
    ],
  },
}
