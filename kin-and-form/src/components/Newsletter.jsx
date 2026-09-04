import { useState } from 'react'

export default function Newsletter() {
  const [email, setEmail] = useState('')
  const [submitted, setSubmitted] = useState(false)

  function handleSubmit(event) {
    event.preventDefault()
    if (!email) return
    setSubmitted(true)
  }

  return (
    <section className="w-full max-w-max-content-width mx-auto px-margin-mobile md:px-margin-desktop py-space-2xl md:py-space-4xl border-t border-outline-variant/30">
      <div className="max-w-xl mx-auto text-center space-y-space-md">
        <span className="text-label-caps font-label-caps text-on-surface-variant">
          ACQUISITIONS &amp; ESSAYS
        </span>
        <h2 className="text-headline-md font-headline-md text-on-surface">
          Stay informed on new editions.
        </h2>
        <p className="text-body-sm font-body-sm text-on-surface-variant">
          Quarterly dispatches on architectural monographs, small-batch foundry runs, and studio
          releases.
        </p>

        {submitted ? (
          <p className="pt-space-sm text-body-sm font-body-sm text-on-surface">
            Thank you — you&apos;re on the list.
          </p>
        ) : (
          <form className="pt-space-sm" onSubmit={handleSubmit}>
            <div className="flex items-center border-b border-on-surface pb-2 max-w-md mx-auto">
              <input
                className="w-full bg-transparent border-0 p-0 text-body-md font-body-md text-on-surface placeholder:text-outline focus:ring-0 focus:outline-none"
                placeholder="Your email address"
                required
                type="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
              />
              <button
                aria-label="Subscribe"
                className="text-on-surface hover:opacity-60 transition-opacity duration-300 ml-2"
                type="submit"
              >
                <span className="material-symbols-outlined text-[20px]">arrow_forward</span>
              </button>
            </div>
          </form>
        )}
      </div>
    </section>
  )
}
