import { useState } from 'react';
import { Check, ExternalLink } from 'lucide-react';
import { POLAR_PRODUCTS } from '../data/polarConfig';

export function PricingSection() {
  const [billing, setBilling] = useState<'monthly' | 'yearly'>('monthly');

  const single = POLAR_PRODUCTS.find(
    (p) => p.tier === 'single' && p.billing === billing,
  )!;
  const allAccess = POLAR_PRODUCTS.find(
    (p) => p.tier === 'all_access' && p.billing === billing,
  )!;

  return (
    <section id="pricing" className="border-y border-[#C48B49]/15 bg-white/60 px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <div className="text-center">
          <span className="text-xs font-medium tracking-[0.28em] text-[#C48B49] uppercase">
            TRANSPARENT PRICING
          </span>
          <h2 className="mt-3 text-3xl font-light tracking-tight text-[#2D2926] md:text-4xl">
            選擇最適合你的聯盟自動化方案
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sm font-light text-[#2D2926]/65">
            支援包月彈性試用與包年超值優惠（年繳省 2 個月），由 Polar.sh 提供安全結帳與授權碼自動發送。
          </p>

          <div className="mt-8 inline-flex rounded-full border border-[#C48B49]/25 bg-[#F7F4EE] p-1">
            <button
              type="button"
              onClick={() => setBilling('monthly')}
              className={`rounded-full px-6 py-2 text-xs font-medium transition-all duration-300 ${
                billing === 'monthly'
                  ? 'bg-[#2D2926] text-[#F7F4EE]'
                  : 'text-[#2D2926]/70 hover:text-[#2D2926]'
              }`}
            >
              包月訂閱
            </button>
            <button
              type="button"
              onClick={() => setBilling('yearly')}
              className={`rounded-full px-6 py-2 text-xs font-medium transition-all duration-300 ${
                billing === 'yearly'
                  ? 'bg-[#C48B49] text-white'
                  : 'text-[#2D2926]/70 hover:text-[#2D2926]'
              }`}
            >
              包年訂閱（省 2 個月）
            </button>
          </div>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-3">
          {/* Free */}
          <div className="flex flex-col justify-between rounded-2xl border border-[#C48B49]/20 bg-[#F7F4EE]/50 p-8">
            <div>
              <h3 className="text-lg font-medium text-[#2D2926]">Free 免費體驗版</h3>
              <p className="mt-2 text-3xl font-light text-[#2D2926]">
                $0 <span className="text-xs text-[#2D2926]/50">/ 永久</span>
              </p>
              <p className="mt-3 text-xs font-light text-[#2D2926]/65">
                適合先測試商品篩選與短網址擷取流程。
              </p>
              <ul className="mt-6 space-y-3 text-xs text-[#2D2926]/80">
                <li className="flex items-center gap-2">
                  <Check className="h-3.5 w-3.5 text-[#C48B49]" />
                  每日 3 次手動選品（每次最多 3 筆）
                </li>
                <li className="flex items-center gap-2">
                  <Check className="h-3.5 w-3.5 text-[#C48B49]" />
                  複製 Muse 對話框文字包
                </li>
                <li className="flex items-center gap-2">
                  <Check className="h-3.5 w-3.5 text-[#C48B49]" />
                  下載商品圖 ZIP 與匯出 CSV
                </li>
              </ul>
            </div>
            <a
              href="#faq"
              className="mt-8 block rounded-full border border-[#2D2926]/20 py-3 text-center text-xs font-medium tracking-wider text-[#2D2926] transition-all duration-300 hover:border-[#C48B49]"
            >
              安裝 Chrome 擴充功能即可使用
            </a>
          </div>

          {/* Single */}
          <div className="flex flex-col justify-between rounded-2xl border border-[#C48B49]/30 bg-white p-8 shadow-sm transition-all duration-300 hover:shadow-xl">
            <div>
              <h3 className="text-lg font-medium text-[#2D2926]">Single 單平台版</h3>
              <p className="mt-2 text-3xl font-light text-[#2D2926]">
                {billing === 'monthly' ? '$9' : '$90'}{' '}
                <span className="text-xs text-[#2D2926]/50">
                  / {billing === 'monthly' ? '月' : '年'}
                </span>
              </p>
              <p className="mt-3 text-xs font-light text-[#2D2926]/65">
                專攻單一主力平台，解鎖完整背景自動化。
              </p>
              <ul className="mt-6 space-y-3 text-xs text-[#2D2926]/80">
                <li className="flex items-center gap-2">
                  <Check className="h-3.5 w-3.5 text-[#C48B49]" />
                  任選綁定 1 個平台（可於側邊欄切換）
                </li>
                <li className="flex items-center gap-2">
                  <Check className="h-3.5 w-3.5 text-[#C48B49]" />
                  每日背景自動排程抓品＋自動送 Muse
                </li>
                <li className="flex items-center gap-2">
                  <Check className="h-3.5 w-3.5 text-[#C48B49]" />
                  一鍵測試選品生片、單次最多 20 筆
                </li>
                <li className="flex items-center gap-2">
                  <Check className="h-3.5 w-3.5 text-[#C48B49]" />
                  支援自訂 Webhook 輸出接口
                </li>
              </ul>
            </div>
            <a
              href={single.checkoutUrl}
              target="_blank"
              rel="noreferrer"
              className="mt-8 inline-flex items-center justify-center gap-1.5 rounded-full border border-[#2D2926] py-3 text-xs font-medium tracking-wider text-[#2D2926] transition-all duration-300 hover:bg-[#2D2926] hover:text-[#F7F4EE]"
            >
              前往 Polar 訂閱 Single
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>

          {/* All-Access */}
          <div className="relative flex flex-col justify-between rounded-2xl border border-[#C48B49] bg-[#0F0F10] p-8 text-[#F7F4EE] shadow-xl">
            <span className="absolute -top-3 right-6 rounded-full bg-gradient-to-r from-[#C48B49] to-[#E2B778] px-3.5 py-1 text-[10px] font-semibold tracking-wider text-[#0F0F10] uppercase">
              最推薦方案
            </span>
            <div>
              <h3 className="text-lg font-medium text-[#F7F4EE]">
                All-Access 全平台專業版
              </h3>
              <p className="mt-2 text-3xl font-light text-[#E2B778]">
                {billing === 'monthly' ? '$19' : '$190'}{' '}
                <span className="text-xs text-[#F7F4EE]/60">
                  / {billing === 'monthly' ? '月' : '年'}
                </span>
              </p>
              <p className="mt-3 text-xs font-light text-[#F7F4EE]/70">
                一次打通台灣與全球 4 大平台，多管道同步累積被動收入。
              </p>
              <ul className="mt-6 space-y-3 text-xs text-[#F7F4EE]/85">
                <li className="flex items-center gap-2">
                  <Check className="h-3.5 w-3.5 text-[#E2B778]" />
                  解鎖全部 4 大平台（蝦皮 · 聯盟網 · Amazon · Klook）
                </li>
                <li className="flex items-center gap-2">
                  <Check className="h-3.5 w-3.5 text-[#E2B778]" />
                  4 平台獨立每日排程＋錯峰排隊送 Muse
                </li>
                <li className="flex items-center gap-2">
                  <Check className="h-3.5 w-3.5 text-[#E2B778]" />
                  各平台專屬 Muse 提示詞與 7 天去重記憶
                </li>
                <li className="flex items-center gap-2">
                  <Check className="h-3.5 w-3.5 text-[#E2B778]" />
                  未來新增分潤平台接口免費自動開通
                </li>
              </ul>
            </div>
            <a
              href={allAccess.checkoutUrl}
              target="_blank"
              rel="noreferrer"
              className="mt-8 inline-flex items-center justify-center gap-1.5 rounded-full bg-gradient-to-r from-[#C48B49] to-[#E2B778] py-3 text-xs font-semibold tracking-wider text-[#0F0F10] transition-all duration-300 hover:brightness-110"
            >
              前往 Polar 訂閱 All-Access
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
