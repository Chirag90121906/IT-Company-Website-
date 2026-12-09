import { Fragment } from 'react'
import type { CSSProperties } from 'react'

type WordsProps = {
  text: string
  offset?: number
}

/** Splits a headline into words that rise in sequence. Text stays real text for selection and assistive tech. */
export function Words({ text, offset = 0 }: WordsProps) {
  const words = text.split(' ')
  return (
    <>
      {words.map((word, index) => (
        <Fragment key={`${word}-${index}`}>
          <span
            className="word"
            style={{ '--word-index': index + offset } as CSSProperties}
          >
            {word}
          </span>
          {index < words.length - 1 ? ' ' : null}
        </Fragment>
      ))}
    </>
  )
}
