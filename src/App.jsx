function App() {
  return (
    <main className="min-h-screen bg-background px-md py-xl text-text sm:px-xl lg:px-2xl">
      <section className="mx-auto grid max-w-container gap-xl lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
        <div className="space-y-lg">
          <p className="text-caption font-semibold uppercase tracking-button text-gold-dark">
            BHOR master design system
          </p>
          <div className="space-y-md">
            <h1 className="max-w-3xl text-h1">
              Premium spiritual commerce, guided by one living theme.
            </h1>
            <p className="max-w-2xl text-body text-muted">
              Every brand color, surface, shadow, radius, and type decision is
              controlled from one central token file and consumed through
              semantic Tailwind classes.
            </p>
          </div>
          <div className="flex flex-col gap-sm sm:flex-row">
            <button className="rounded-pill bg-primary px-lg py-sm text-button font-bold uppercase tracking-button text-white shadow-soft transition hover:bg-primary-dark">
              Shop festive edits
            </button>
            <button className="rounded-pill border border-border bg-surface px-lg py-sm text-button font-bold uppercase tracking-button text-primary transition hover:border-primary hover:bg-primary-soft">
              View tokens
            </button>
          </div>
        </div>

        <div className="rounded-lg border border-border bg-surface p-lg shadow-card">
          <div className="rounded-md bg-cream p-lg">
            <div className="mb-lg flex items-center justify-between border-b border-border pb-md">
              <div>
                <p className="text-caption uppercase tracking-button text-muted">
                  Signature palette
                </p>
                <h2 className="text-h3">BHOR Puja Edit</h2>
              </div>
              <span className="rounded-pill bg-gold-light px-sm py-xs text-caption font-semibold text-heading">
                Festive
              </span>
            </div>

            <div className="grid gap-sm sm:grid-cols-2">
              <div className="rounded-md bg-primary p-md text-white">
                <p className="text-caption uppercase tracking-button">
                  Primary
                </p>
                <p className="mt-xl font-heading text-h3">Deep maroon</p>
              </div>
              <div className="rounded-md bg-gold p-md text-heading">
                <p className="text-caption uppercase tracking-button">
                  Gold
                </p>
                <p className="mt-xl font-heading text-h3">Warm festive</p>
              </div>
              <div className="rounded-md border border-border bg-surface p-md">
                <p className="text-caption uppercase tracking-button text-muted">
                  Surface
                </p>
                <p className="mt-xl font-heading text-h3 text-heading">
                  Ivory calm
                </p>
              </div>
              <div className="rounded-md border border-border-strong bg-surface-soft p-md">
                <p className="text-caption uppercase tracking-button text-muted">
                  Border
                </p>
                <p className="mt-xl font-heading text-h3 text-heading">
                  Temple warmth
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}

export default App
