import Logo from "../assets/react.svg";

export default function Header() {
  return (
    <header className="flex h-16 items-center justify-between gap-3 text-sm">
      <a href="#top" aria-label="Back to top" className="inline-flex items-center gap-2 font-bold">
        <img src={Logo} alt="" className="h-8 w-8" />
        <span className="hidden sm:inline">Tailwind playground</span>
      </a>
      <nav aria-label="Main" className="flex items-center gap-2 sm:gap-5">
        <a className="px-2 py-3 hover:text-blue-700" href="#playground">Playground</a>
        <a className="rounded-lg bg-slate-900 px-3 py-3 text-white hover:bg-slate-700" href="https://tailwindcss.com/docs">
          Read docs ↗
        </a>
      </nav>
    </header>
  );
}
