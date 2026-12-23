function Experience() {
  return (
    <div className="w-full max-w-5xl mx-auto">
      <h2 className="text-4xl sm:text-5xl font-bold text-center">Work experience</h2>
      <div className="h-8" />
      <div className="grid md:grid-cols-2 gap-x-5 md:grid-rows-[repeat(5,auto)]">
        {[...WORK_EXPERIENCE].reverse().map((j) => (
          <article
            key={j.when}
            className="hud mb-5 md:mb-0 md:row-span-5 grid md:grid-rows-subgrid border-t-4 !border-t-sky-300"
          >
            <header className="px-6 pt-5 pb-4 border-b border-white/10">
              <p className="m !text-sky-200">BC Hydro · {j.when}</p>
              <h3 className="text-2xl font-bold mt-1">{j.team}</h3>
              <p className="text-slate-300 text-base">{j.role}</p>
            </header>
            {j.did.map(([h, x]) => (
              <div key={h} className="mx-6 pt-4 pl-4 relative">
                <span className="absolute left-0 top-5 bottom-1 w-0.5 rounded bg-sky-300" />
                <h4 className="font-bold leading-6">{h}</h4>
                <p className="text-slate-300 text-base leading-relaxed">{x}</p>
              </div>
            ))}
            <div className="flex flex-wrap content-start gap-2 px-6 pt-5 pb-6">
              {j.tools.map((x) => (
                <span key={x} className="m rounded-full border border-white/20 px-3 py-0.5">
                  {x}
                </span>
              ))}
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
