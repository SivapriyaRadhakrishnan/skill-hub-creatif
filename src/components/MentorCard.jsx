export default function MentorCard({ mentor, number, active = false }) {
  return (
    <article
      className={`group relative h-full w-full overflow-hidden rounded-[24px] border bg-[#1E1718] shadow-[0_18px_40px_rgb(31_11_15/0.2)] transition-[border-color,box-shadow] duration-500 ${
        active
          ? 'border-[#FF1735] shadow-[0_0_0_1px_#FF1735,0_0_30px_rgb(255_23_53/0.55),0_22px_50px_rgb(31_11_15/0.32)]'
          : 'border-white/15 hover:border-[#FF1735]/80 hover:shadow-[0_0_24px_rgb(255_23_53/0.32),0_18px_40px_rgb(31_11_15/0.24)]'
      }`}
    >
      <img
        src={mentor.image}
        alt={`Fictional portrait of ${mentor.name}`}
        loading="lazy"
        draggable="false"
        className="absolute inset-0 size-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.04]"
      />
      <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-[#100D0E] via-[#140F10]/10 to-[#140F10]/5" />
      <span className="absolute top-4 left-4 text-xs font-bold tracking-[0.16em] text-white/85 tabular-nums sm:top-5 sm:left-5">
        {String(number).padStart(2, '0')}
      </span>
      <div className="absolute inset-x-0 bottom-0 px-4 pb-5 text-center sm:px-5 sm:pb-6">
        <p className="text-[0.6rem] font-bold tracking-[0.18em] text-[#FF6B7E] uppercase sm:text-[0.65rem]">
          {mentor.role}
        </p>
        <h3 className="mt-1.5 text-lg leading-tight font-semibold tracking-[-0.02em] text-white sm:text-xl">
          {mentor.name}
        </h3>
      </div>
    </article>
  )
}
