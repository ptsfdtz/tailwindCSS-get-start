import { useState } from "react";

// Keep the original clip optional when checking out only the source files.
const clips = import.meta.glob("../assets/TailwindCSS.mp4", {
  query: "?url", import: "default", eager: true,
});
const clip = Object.values(clips)[0];
const choices = {
  Color: ["bg-blue-700", "bg-violet-700", "bg-emerald-700"],
  Corners: ["rounded-none", "rounded-lg", "rounded-full"],
  Spacing: ["p-2", "p-4", "p-6"],
};
const defaults = { Color: choices.Color[0], Corners: choices.Corners[1], Spacing: choices.Spacing[1] };

export default function Hero() {
  const [styles, setStyles] = useState(defaults);
  const [status, setStatus] = useState("");
  const [unavailable, setUnavailable] = useState(false);
  const className = [...Object.values(styles), "font-semibold", "text-white"].join(" ");

  async function copyClasses() {
    try {
      await navigator.clipboard.writeText(className);
      setStatus("Classes copied.");
    } catch {
      setStatus("Select the class list above and copy it manually.");
    }
  }

  return (
    <>
      <section className="mx-auto grid max-w-3xl justify-items-center gap-6 py-12 text-center sm:py-20">
        <p className="text-sm font-semibold uppercase tracking-widest text-blue-700">React + Tailwind CSS</p>
        <h1 className="text-4xl font-black tracking-tight sm:text-6xl">
          Style a button,<br />one class at a time.
        </h1>
        <p className="max-w-xl text-lg leading-relaxed text-slate-600">
          Change the color, corners and spacing. Watch the preview update and copy the classes into your own project.
        </p>
        <div className="flex flex-wrap justify-center gap-3 text-base">
          <a className="rounded-lg bg-blue-700 px-5 py-3 font-semibold text-white hover:bg-blue-800" href="#playground">Try the controls ↓</a>
          {clip && <a className="rounded-lg border px-5 py-3 hover:bg-slate-100" href="#watch">Watch video</a>}
        </div>
      </section>
      <section id="playground" aria-labelledby="controls-title" className="grid gap-5 rounded-3xl border border-slate-200 bg-white p-4 text-left shadow-sm sm:p-8 lg:grid-cols-2">
        <div className="min-w-0">
          <div className="flex items-center justify-between gap-5">
            <h2 id="controls-title" className="text-xl font-bold">Button playground</h2>
            <button className="p-2 font-semibold text-blue-700" type="button" onClick={() => { setStyles(defaults); setStatus(""); }}>Reset</button>
          </div>
          {Object.entries(choices).map(([label, values]) => (
            <fieldset key={label} className="mt-5 min-w-0">
              <legend className="mb-2 text-sm font-semibold text-slate-600">{label}</legend>
              <div className="flex flex-wrap gap-2">
                {values.map((value) => (
                  <button key={value} type="button" aria-pressed={styles[label] === value}
                    className="rounded-md border border-slate-200 px-3 py-2.5 font-mono text-xs hover:border-blue-500 aria-pressed:border-blue-700 aria-pressed:bg-blue-50 aria-pressed:text-blue-800"
                    onClick={() => { setStyles({ ...styles, [label]: value }); setStatus(""); }}>
                    {value}
                  </button>
                ))}
              </div>
            </fieldset>
          ))}
        </div>
        <div className="flex min-w-0 flex-col">
          <div className="grid min-h-48 flex-1 place-items-center rounded-2xl bg-slate-100">
            <span id="preview" className={className}>Hello, Tailwind!</span>
          </div>
          <code className="my-4 block select-all break-words text-sm text-slate-700">{className}</code>
          <div className="flex flex-wrap items-center gap-3 text-sm">
            <button className="rounded-lg bg-slate-900 px-4 py-3 text-white" type="button" onClick={copyClasses}>Copy classes</button>
            <span role="status">{status}</span>
          </div>
        </div>
      </section>
      {clip && (
        <section id="watch" className="mx-auto mt-14 max-w-3xl">
          <h2 className="mb-5 text-2xl font-semibold">Tailwind CSS walkthrough</h2>
          {unavailable ? <p>Video unavailable. Try the playground above.</p> :
            <video aria-label="Tailwind CSS walkthrough" controls playsInline preload="none" src={clip}
              className="w-full rounded-xl bg-slate-100" onError={() => setUnavailable(true)} />}
        </section>
      )}
    </>
  );
}
