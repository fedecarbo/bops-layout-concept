---
group: Application UI
category: Elements
element: Buttons
variant: Buttons with leading icon
tech: React
tailwind: v4.1
deps:
  - '@heroicons/react/20/solid'
tags:
  - button
  - icon
  - leading-icon
  - multiple-sizes
a11y:
  - aria-hidden on decorative icons
  - keyboard focus indicators
  - focus-visible outline
notes: |
  Primary buttons with leading icons in three sizes. Uses negative left margin (-ml-0.5) to optically align icon with button padding. Gap utility provides consistent spacing between icon and text.
---

```tsx
import { CheckCircleIcon } from '@heroicons/react/20/solid'

export default function Example() {
  return (
    <>
      <button
        type="button"
        className="inline-flex items-center gap-x-1.5 rounded-md bg-indigo-600 px-2.5 py-1.5 text-sm font-semibold text-white shadow-xs hover:bg-indigo-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
      >
        <CheckCircleIcon aria-hidden="true" className="-ml-0.5 size-5" />
        Button text
      </button>
      <button
        type="button"
        className="inline-flex items-center gap-x-1.5 rounded-md bg-indigo-600 px-3 py-2 text-sm font-semibold text-white shadow-xs hover:bg-indigo-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
      >
        <CheckCircleIcon aria-hidden="true" className="-ml-0.5 size-5" />
        Button text
      </button>
      <button
        type="button"
        className="inline-flex items-center gap-x-2 rounded-md bg-indigo-600 px-3.5 py-2.5 text-sm font-semibold text-white shadow-xs hover:bg-indigo-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
      >
        <CheckCircleIcon aria-hidden="true" className="-ml-0.5 size-5" />
        Button text
      </button>
    </>
  )
}
```
