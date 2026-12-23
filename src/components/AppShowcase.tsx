import { useEffect, useState } from 'react';
import {
  Check,
  Clock,
  Copy,
  Crown,
  ExternalLink,
  Pause,
  Play,
  Rocket,
  ShoppingBag,
  Sparkles,
  Video,
} from 'lucide-react';

type ShowcaseTab = 'collect' | 'muse' | 'schedule';

const SCENES: Array<{ id: ShowcaseTab; label: string; durationMs: number }> = [
  { id: 'collect', label: '1. 側邊欄自動選品', durationMs: 4800 },
  { id: 'muse', label: '2. 自動送 Muse 生片', durationMs: 4800 },
  { id: 'schedule', label: '3. 多平台排程＆Webhook', durationMs: 4800 },
];

export function AppShowcase() {
  const [tab, setTab] = useState<ShowcaseTab>('collect');
  const [isPlaying, setIsPlaying] = useState<boolean>(true);
  const [tick, setTick] = useState<number>(0);

  // Smooth animation tick + auto-advance across scenes like a live demo video
  useEffect(() => {
    if (!isPlaying) return;
    const interval = setInterval(() => {
      setTick((prev) => {
        const next = prev + 1;
        if (next >= 48) {
          setTab((curr) => {
            const idx = SCENES.findIndex((s) => s.id === curr);
            return SCENES[(idx + 1) % SCENES.length]!.id;
          });
          return 0;
        }
        return next;
      });
    }, 100);
    return () => clearInterval(interval);
  }, [isPlaying]);

  function handleSelectScene(nextTab: ShowcaseTab) {
    setTab(nextTab);
    setTick(0);
  }

  const sceneProgress = Math.min(100, Math.round((tick / 48) * 100));
  const collectedCount = Math.min(10, Math.max(1, Math.floor((tick / 48) * 10) + 1));
  const museReady = tick >= 24;

  return (
    <section id="showcase" className="mx-auto max-w-6xl px-6 py-20">
      <div className="mb-10 flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <div>
          <span className="text-xs font-medium tracking-[0.28em] text-[#C48B49] uppercase">
            CHROME EXTENSION LIVE DEMO
          </span>
          <h2 className="mt-3 text-3xl font-light tracking-tight text-[#2D2926] md:text-4xl">
            打開 Chrome 側邊欄，
            <span className="inline-block bg-gradient-to-r from-[#C48B49] to-[#966428] bg-clip-text font-normal text-transparent">
              動態操作實機演示
            </span>
          </h2>
        </div>

        {/* Interactive Screen Switcher + Play/Pause */}
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setIsPlaying((v) => !v)}
            className="inline-flex items-center gap-1.5 rounded-full border border-[#C48B49]/40 bg-white px-3.5 py-1.5 text-xs font-medium text-[#2D2926] transition hover:border-[#C48B49]"
          >
            {isPlaying ? (
              <>
                <Pause className="h-3.5 w-3.5 text-[#C48B49]" />
                暫停演示
              </>
            ) : (
              <>
                <Play className="h-3.5 w-3.5 text-[#C48B49]" />
                播放演示
              </>
            )}
          </button>

          <div className="inline-flex rounded-full border border-[#C48B49]/25 bg-white p-1">
            {SCENES.map((s) => (
              <button
                key={s.id}
                type="button"
                onClick={() => handleSelectScene(s.id)}
                className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition ${
                  tab === s.id
                    ? 'bg-[#2D2926] text-[#F7F4EE]'
                    : 'text-[#2D2926]/70 hover:text-[#2D2926]'
                }`}
              >
                {s.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Simulated Chrome Browser Frame */}
      <div className="overflow-hidden rounded-2xl border border-[#C48B49]/30 bg-white shadow-xl">
        {/* Browser Titlebar */}
        <div className="flex items-center justify-between border-b border-slate-200 bg-slate-100 px-4 py-2.5">
          <div className="flex items-center gap-1.5">
            <span className="h-3 w-3 rounded-full bg-rose-400" />
            <span className="h-3 w-3 rounded-full bg-amber-400" />
            <span className="h-3 w-3 rounded-full bg-emerald-400" />
          </div>
          <div className="mx-4 flex-1 rounded-full bg-white px-4 py-1 text-center font-mono text-[11px] text-slate-500">
            {tab === 'collect'
              ? 'https://affiliate.shopee.tw/offer/product_offer'
              : tab === 'muse'
                ? 'https://muse.ai/'
                : 'Chrome Extension · Link2Muse Side Panel'}
          </div>
          <span className="hidden items-center gap-1.5 rounded-full bg-[#2D2926] px-2.5 py-0.5 text-[10px] font-semibold text-[#E2B778] sm:inline-flex">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
            {isPlaying ? '動態演示中' : '已暫停'}
          </span>
        </div>

        {/* Video-style Timeline Progress Bar */}
        <div className="h-1 w-full bg-slate-200">
          <div
            className="h-full bg-gradient-to-r from-[#EE4D2D] via-[#C48B49] to-[#E2B778] transition-all duration-100"
            style={{ width: `${sceneProgress}%` }}
          />
        </div>

        {/* Screen 1: Animated Browser Page + Link2Muse Side Panel */}
        {tab === 'collect' && (
          <div className="grid grid-cols-1 lg:grid-cols-12">
            {/* Left: Simulated Affiliate Page */}
            <div className="border-b border-slate-200 bg-slate-50 p-6 lg:col-span-7 lg:border-r lg:border-b-0">
              <div className="mb-4 flex items-center justify-between">
                <div>
                  <p className="text-xs font-bold text-[#EE4D2D]">蝦皮分潤計畫 · 商品推廣</p>
                  <p className="text-[11px] text-slate-500">
                    正在掃描商品並自動抓取專屬短網址（{collectedCount}/10）...
                  </p>
                </div>
                <span className="rounded-full bg-emerald-100 px-2.5 py-0.5 text-[10px] font-semibold text-emerald-700">
                  已登入本機帳號
                </span>
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {[
                  {
                    name: '韓國熱銷 磁吸無線行動電源 10000mAh',
                    price: 'NT$690',
                    sold: '月銷 4,200+',
                    rate: '14.5%',
                    link: 'https://s.shopee.tw/8K9xP2mL1Q',
                    activeAt: 8,
                  },
                  {
                    name: '極簡陶瓷手沖咖啡濾杯禮盒組',
                    price: 'NT$520',
                    sold: '月銷 2,850+',
                    rate: '12.0%',
                    link: 'https://s.shopee.tw/4Vm7Q9zN8W',
                    activeAt: 22,
                  },
                ].map((card, idx) => {
                  const done = tick >= card.activeAt;
                  const scanning = !done && tick >= idx * 12;
                  return (
                    <div
                      key={card.name}
                      className={`rounded-xl border bg-white p-3.5 shadow-xs transition-all duration-300 ${
                        scanning
                          ? 'scale-[1.02] border-[#EE4D2D] ring-2 ring-[#EE4D2D]/20'
                          : done
                            ? 'border-emerald-300'
                            : 'border-slate-200'
                      }`}
                    >
                      <div className="mb-2.5 flex h-24 items-center justify-center rounded-lg bg-gradient-to-br from-orange-50 to-amber-50 text-[#EE4D2D]">
                        <ShoppingBag
                          className={`h-8 w-8 transition-transform duration-500 ${
                            scanning ? 'scale-110' : 'opacity-75'
                          }`}
                        />
                      </div>
                      <p className="truncate text-xs font-semibold text-slate-800">
                        {card.name}
                      </p>
                      <div className="mt-1 flex items-center justify-between text-[11px] text-slate-500">
                        <span>
                          {card.price} · {card.sold}
                        </span>
                        <span className="font-bold text-[#EE4D2D]">分潤 {card.rate}</span>
                      </div>
                      <div className="mt-2.5 flex items-center justify-between rounded-lg bg-slate-50 px-2.5 py-1.5 text-[10px]">
                        <span className="font-mono text-indigo-600">
                          {done ? card.link : '正在取得短網址...'}
                        </span>
                        <span
                          className={`font-semibold ${
                            done ? 'text-emerald-600' : 'animate-pulse text-[#EE4D2D]'
                          }`}
                        >
                          {done ? '✓ 已取得' : '抓取中'}
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Right: Actual Link2Muse Side Panel Mockup */}
            <div className="bg-white p-5 lg:col-span-5">
              <div className="flex items-center justify-between border-b border-slate-200 pb-3">
                <div className="flex items-center gap-2">
                  <span className="flex h-6 w-6 items-center justify-center rounded-lg bg-[#EE4D2D] text-white">
                    <ShoppingBag className="h-3.5 w-3.5" />
                  </span>
                  <div>
                    <p className="text-xs font-bold text-slate-900">Link2Muse</p>
                    <p className="text-[10px] text-slate-500">Chrome 側邊欄選品助手</p>
                  </div>
                </div>
                <span className="inline-flex items-center gap-1 rounded-full bg-amber-100 px-2 py-0.5 text-[10px] font-semibold text-amber-800">
                  <Crown className="h-2.5 w-2.5" />
                  Pro 全平台
                </span>
              </div>

              <div className="mt-3 grid grid-cols-4 gap-1">
                {['蝦皮分潤', '聯盟網', 'Amazon', 'Klook/KKday'].map((p, idx) => (
                  <div
                    key={p}
                    className={`rounded-md border px-1 py-1 text-center text-[10px] font-semibold ${
                      idx === 0
                        ? 'border-[#EE4D2D] bg-orange-50 text-[#EE4D2D]'
                        : 'border-slate-200 bg-slate-50 text-slate-600'
                    }`}
                  >
                    {p}
                  </div>
                ))}
              </div>

              <div className="mt-2.5 grid grid-cols-3 gap-2 text-[10px]">
                <div className="rounded-md border border-slate-200 px-2 py-1">
                  <span className="block text-slate-400">最低分潤率</span>
                  <span className="font-bold text-slate-800">10%</span>
                </div>
                <div className="rounded-md border border-slate-200 px-2 py-1">
                  <span className="block text-slate-400">最低銷量</span>
                  <span className="font-bold text-slate-800">2000</span>
                </div>
                <div className="rounded-md border border-slate-200 px-2 py-1">
                  <span className="block text-slate-400">抓取上限</span>
                  <span className="font-bold text-slate-800">10 筆</span>
                </div>
              </div>

              <div className="mt-2.5 grid grid-cols-2 gap-1.5">
                <div className="flex items-center justify-center gap-1 rounded-lg bg-[#EE4D2D] py-1.5 text-[11px] font-semibold text-white">
                  <Play className="h-3 w-3" />
                  抓取進度 {collectedCount}/10
                </div>
                <div className="flex items-center justify-center gap-1 rounded-lg bg-indigo-600 py-1.5 text-[11px] font-semibold text-white">
                  <Rocket className="h-3 w-3" />
                  一鍵測試：選1→Muse
                </div>
              </div>

              <div className="mt-3 space-y-2 rounded-xl border border-slate-200 bg-slate-50 p-3">
                <div className="flex items-center justify-between text-[11px]">
                  <span className="font-semibold text-slate-800">
                    蝦皮分潤明細 ({collectedCount})
                  </span>
                  <span className="text-[10px] text-emerald-700">✓ 已避開 7 天重複品</span>
                </div>
                <div className="rounded-lg border border-slate-200 bg-white p-2 text-[11px]">
                  <p className="truncate font-semibold text-slate-800">
                    1. 韓國熱銷 磁吸無線行動電源 10000mAh
                  </p>
                  <p className="text-[10px] text-slate-500">
                    NT$690 · 已售出 4,200+ · <strong className="text-[#EE4D2D]">分潤 14.5%</strong>
                  </p>
                  <p className="mt-0.5 inline-flex items-center gap-1 font-mono text-[10px] text-indigo-600">
                    https://s.shopee.tw/8K9xP2mL1Q
                    <ExternalLink className="h-2.5 w-2.5" />
                  </p>
                </div>
              </div>

              <div className="mt-3 grid grid-cols-2 gap-1.5">
                <div className="flex items-center justify-center gap-1 rounded-lg bg-[#EE4D2D] py-1.5 text-[11px] font-semibold text-white">
                  <Sparkles className="h-3 w-3" />
                  自動送進 Muse.ai
                </div>
                <div className="flex items-center justify-center gap-1 rounded-lg bg-slate-900 py-1.5 text-[11px] font-semibold text-white">
                  <Copy className="h-3 w-3" />
                  複製文字包
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Screen 2: Animated Auto-Send to Meta Muse */}
        {tab === 'muse' && (
          <div className="grid grid-cols-1 gap-6 bg-[#0F0F10] p-6 text-[#F7F4EE] md:grid-cols-2">
            <div className="space-y-4 rounded-xl border border-white/10 bg-white/5 p-5">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-[#E2B778]">
                  Link2Muse 自動傳送至 Muse.ai
                </span>
                <span className="rounded-full bg-emerald-500/20 px-2.5 py-0.5 text-[10px] text-emerald-300">
                  {tick < 12 ? '正在附加商品圖...' : '✓ 已自動點擊送出'}
                </span>
              </div>
              <div className="flex gap-2">
                <div
                  className={`flex h-16 w-16 items-center justify-center rounded-lg border text-[10px] transition-all duration-300 ${
                    tick >= 6
                      ? 'scale-100 border-[#E2B778]/50 bg-[#E2B778]/15 text-[#E2B778]'
                      : 'scale-95 border-white/15 bg-white/5 text-white/40'
                  }`}
                >
                  01_產品圖.jpg
                </div>
                <div
                  className={`flex h-16 w-16 items-center justify-center rounded-lg border text-[10px] transition-all duration-300 ${
                    tick >= 10
                      ? 'scale-100 border-[#E2B778]/50 bg-[#E2B778]/15 text-[#E2B778]'
                      : 'scale-95 border-white/15 bg-white/5 text-white/40'
                  }`}
                >
                  02_咖啡組.jpg
                </div>
              </div>
              <div className="rounded-lg border border-white/10 bg-black/40 p-3 font-mono text-[11px] leading-relaxed text-white/80">
                請根據以下我篩選好的蝦皮高分潤商品與對應編號的商品圖片，幫我為每個商品生成一支 15 秒產品推廣短影片（適合 IG Reels / Threads）＋ 一段自然有生活感的帶貨貼文...
                <br />
                <span className="text-[#E2B778]">
                  1. 【韓國熱銷 磁吸無線行動電源】 https://s.shopee.tw/8K9xP2mL1Q
                </span>
              </div>
            </div>

            <div className="flex flex-col justify-between rounded-xl border border-[#C48B49]/30 bg-gradient-to-br from-[#1b1917] to-[#0F0F10] p-5">
              <div>
                <div className="flex items-center justify-between text-xs font-semibold text-[#E2B778]">
                  <span className="inline-flex items-center gap-2">
                    <Video className="h-4 w-4" />
                    Meta Muse 自動生成結果預覽
                  </span>
                  <span className="text-[10px] text-white/60">
                    {museReady ? '✓ 生成完成' : 'AI 影片生成中...'}
                  </span>
                </div>
                <div className="mt-4 flex h-36 items-center justify-center rounded-xl border border-white/10 bg-black/50 text-center">
                  {museReady ? (
                    <div>
                      <Play className="mx-auto h-8 w-8 text-[#E2B778]" />
                      <p className="mt-2 text-xs text-white/85">
                        15s 垂直短影音已生成（Reels / Shorts 比例）
                      </p>
                    </div>
                  ) : (
                    <div className="space-y-2">
                      <Sparkles className="mx-auto h-7 w-7 animate-spin text-[#E2B778]" />
                      <p className="text-xs text-white/65">正在合成產品動態畫面與字幕...</p>
                    </div>
                  )}
                </div>
              </div>
              <div className="mt-4 rounded-lg border border-white/10 bg-white/5 p-3 text-xs leading-relaxed text-white/85">
                「出門最怕手機剩 10% 電！這顆磁吸行動電源吸上去直接充，完全不用帶線…」
                <span className="mt-1 block font-mono text-[11px] text-[#E2B778]">
                  👉 專屬優惠連結：https://s.shopee.tw/8K9xP2mL1Q
                </span>
              </div>
            </div>
          </div>
        )}

        {/* Screen 3: Animated Per-Platform Schedules & Webhook */}
        {tab === 'schedule' && (
          <div className="grid grid-cols-1 gap-6 bg-slate-50 p-6 md:grid-cols-2">
            <div className="space-y-3 rounded-xl border border-slate-200 bg-white p-5">
              <div className="flex items-center gap-2 text-xs font-bold text-slate-900">
                <Clock className="h-4 w-4 text-[#EE4D2D]" />
                各平台獨立每日排程（背景自動排隊不撞車）
              </div>
              {[
                { name: '蝦皮分潤', time: '09:00', on: true, note: '分潤 ≥ 10% · 銷量 ≥ 2000' },
                { name: '聯盟網 Affiliates.One', time: '09:15', on: true, note: '關鍵字「熱銷」自動搜尋' },
                { name: 'Amazon 美/日', time: '12:00', on: true, note: '英文 Reels 提示詞模板' },
                { name: 'Klook / KKday', time: '18:00', on: false, note: '旅遊攻略口吻模板' },
              ].map((row, idx) => {
                const activeRow = Math.floor(tick / 12) % 3 === idx && row.on;
                return (
                  <div
                    key={row.name}
                    className={`flex items-center justify-between rounded-lg border px-3 py-2 text-xs transition-all duration-300 ${
                      activeRow
                        ? 'border-[#EE4D2D] bg-orange-50/50'
                        : 'border-slate-200 bg-white'
                    }`}
                  >
                    <div>
                      <p className="font-semibold text-slate-800">{row.name}</p>
                      <p className="text-[10px] text-slate-500">{row.note}</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-[11px] text-slate-600">{row.time}</span>
                      <span
                        className={`rounded-full px-2 py-0.5 text-[10px] font-semibold ${
                          row.on
                            ? 'bg-emerald-100 text-emerald-700'
                            : 'bg-slate-200 text-slate-500'
                        }`}
                      >
                        {activeRow ? '排程執行中' : row.on ? '已開啟' : '關閉'}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="rounded-xl border border-slate-200 bg-slate-900 p-5 text-slate-100">
              <div className="flex items-center justify-between text-xs">
                <span className="font-semibold text-[#E2B778]">
                  自訂 Webhook JSON 輸出（串接 n8n / Make）
                </span>
                <span className="inline-flex items-center gap-1 text-[10px] text-emerald-400">
                  <Check className="h-3 w-3" />
                  POST 200 OK
                </span>
              </div>
              <pre className="mt-3 overflow-x-auto font-mono text-[11px] leading-relaxed text-slate-300">
{`{
  "source": "Link2Muse",
  "platform": "affiliates_one",
  "capturedAt": "2026-12-23T09:15:02Z",
  "items": [
    {
      "title": "【花果飲】熱銷 Top1",
      "commissionRate": 6.4,
      "shortLink": "https://pub.affiliates.one/..."
    }
  ]
}`}
              </pre>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
