const backdrop =
  "bg-[radial-gradient(circle_at_20%_30%,#ff7a9c,transparent_45%),radial-gradient(circle_at_80%_70%,#4de0c0,transparent_45%),linear-gradient(120deg,#7a8cff,#a06bff)]"

const panel =
  "flex h-28 flex-1 items-center justify-center rounded-card text-[15px] font-medium text-primary outline outline-[1.5px] -outline-offset-[1.5px] outline-elevated-10 shadow-tooltip"

export default function GlassCompare() {
  return (
    <div className={`flex w-full flex-col gap-4 rounded-card p-6 sm:flex-row ${backdrop}`}>
      <div className={`${panel} bg-tooltip/60 backdrop-blur-[16px]`}>Glass</div>
      <div className={`${panel} bg-surface`}>Opaque</div>
    </div>
  )
}
