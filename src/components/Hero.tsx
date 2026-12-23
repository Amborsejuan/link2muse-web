import { ArrowRight, PlayCircle } from 'lucide-react';

export function Hero() {
  return (
    <section className="relative flex min-h-[78vh] flex-col items-center justify-center overflow-hidden bg-[#F7F4EE] px-6 py-20 text-center">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(196,139,73,0.12),_transparent_55%)]" />

      <div className="relative mb-5 inline-flex items-center gap-2 rounded-full border border-[#C48B49]/30 bg-white/80 px-4 py-1.5 text-[11px] font-medium tracking-[0.2em] text-[#C48B49] uppercase">
        <span className="h-2 w-2 rounded-full bg-[#EE4D2D]" />
        CHROME 瀏覽器專屬擴充功能插件（CHROME EXTENSION）
      </div>

      <h1 className="relative max-w-4xl text-4xl leading-tight font-light tracking-tight text-[#2D2926] md:text-6xl">
        裝進 Chrome 側邊欄，
        <br />
        <span className="inline-block bg-gradient-to-r from-[#C48B49] via-[#D4A359] to-[#966428] bg-clip-text font-normal text-transparent">
          一鍵選品直達 Meta Muse 短影音工廠
        </span>
      </h1>

      <p className="relative mt-6 max-w-2xl text-sm leading-relaxed font-light text-[#2D2926]/70 md:text-base">
        <strong>Link2Muse 是一款 Chrome 瀏覽器擴充功能插件</strong>，免安裝複雜桌面軟體、免交出帳號密碼。
        打開你已登入的 Chrome 分頁，即可自動篩選蝦皮分潤、聯盟網 Affiliates.One、Amazon 與 Klook／KKday 爆品，
        擷取專屬短網址與商品圖並直接送進 Muse.ai 生成推廣影片與貼文。
      </p>

      <div className="relative mt-9 flex flex-col gap-4 sm:flex-row">
        <a
          href="#pricing"
          className="inline-flex items-center justify-center gap-2 rounded-full bg-[#2D2926] px-8 py-3.5 text-xs font-medium tracking-wider text-[#F7F4EE] transition-all duration-300 hover:bg-[#C48B49]"
        >
          查看訂閱方案
          <ArrowRight className="h-3.5 w-3.5" />
        </a>
        <a
          href="#showcase"
          className="inline-flex items-center justify-center gap-2 rounded-full border border-[#2D2926]/20 px-8 py-3.5 text-xs font-medium tracking-wider text-[#2D2926] transition-all duration-300 hover:border-[#C48B49] hover:text-[#C48B49]"
        >
          <PlayCircle className="h-3.5 w-3.5" />
          預覽插件實機畫面
        </a>
      </div>

      {/* Editorial Stat Strip */}
      <div className="relative mt-16 grid w-full max-w-3xl grid-cols-3 divide-x divide-[#C48B49]/20 rounded-2xl border border-[#C48B49]/20 bg-white/70 px-6 py-5 backdrop-blur-xs">
        <div>
          <p className="text-2xl font-light text-[#2D2926] md:text-3xl">4 大平台</p>
          <p className="mt-1 text-[11px] tracking-wider text-[#2D2926]/55">
            蝦皮 · 聯盟網 · Amazon · Klook
          </p>
        </div>
        <div>
          <p className="text-2xl font-light text-[#2D2926] md:text-3xl">7 天去重</p>
          <p className="mt-1 text-[11px] tracking-wider text-[#2D2926]/55">
            自動避開重複商品
          </p>
        </div>
        <div>
          <p className="text-2xl font-light text-[#2D2926] md:text-3xl">100% 本機</p>
          <p className="mt-1 text-[11px] tracking-wider text-[#2D2926]/55">
            沿用瀏覽器登入無須交出密碼
          </p>
        </div>
      </div>
    </section>
  );
}
