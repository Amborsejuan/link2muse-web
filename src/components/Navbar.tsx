import { Sparkles } from 'lucide-react';

export function Navbar() {
  return (
    <header className="sticky top-0 z-40 border-b border-[#C48B49]/15 bg-[#F7F4EE]/85 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <a href="#" className="flex items-center gap-2.5 text-left">
          <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#2D2926] text-[#E2B778]">
            <Sparkles className="h-4 w-4" />
          </span>
          <div>
            <span className="block text-sm font-semibold tracking-wider text-[#2D2926]">
              LINK2MUSE
            </span>
            <span className="block text-[10px] tracking-[0.2em] text-[#2D2926]/55 uppercase">
              Affiliate × Muse AI
            </span>
          </div>
        </a>

        <nav className="hidden items-center gap-8 text-xs tracking-widest text-[#2D2926]/75 uppercase md:flex">
          <a href="#features" className="transition hover:text-[#C48B49]">
            核心功能
          </a>
          <a href="#platforms" className="transition hover:text-[#C48B49]">
            支援平台
          </a>
          <a href="#pricing" className="transition hover:text-[#C48B49]">
            訂閱方案
          </a>
          <a href="#faq" className="transition hover:text-[#C48B49]">
            常見問題
          </a>
        </nav>

        <a
          href="#pricing"
          className="rounded-full bg-[#2D2926] px-5 py-2 text-xs font-medium tracking-wider text-[#F7F4EE] transition-all duration-300 hover:bg-[#C48B49]"
        >
          立即訂閱
        </a>
      </div>
    </header>
  );
}
