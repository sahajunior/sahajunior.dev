export function EmailSidebar() {
  return (
    <aside
      className="side-rail side-rail--right pointer-events-none z-40"
    >
      <div className="side-rail__content pointer-events-auto flex flex-col items-center">
        <a
          href="mailto:sahajunior@outlook.com"
          className="side-rail__email font-mono text-xs tracking-[0.18em] text-(--slate) transition hover:-translate-y-1 hover:text-(--green) [writing-mode:vertical-rl]"
        >
          sahajunior@outlook.com
        </a>
        <div className="side-rail__line" />
      </div>
    </aside>
  )
}
