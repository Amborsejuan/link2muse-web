import { CalendarClock, Globe2, Layers, Sparkles, Webhook } from 'lucide-react';

export function FeaturesBento() {
  return (
    <section id="features" className="mx-auto max-w-6xl px-6 py-24">
      <div className="mb-14 max-w-2xl">
        <span className="text-xs font-medium tracking-[0.28em] text-[#C48B49] uppercase">
          WORKFLOW ARCHITECTURE
        </span>
        <h2 className="mt-3 text-3xl font-light tracking-tight text-[#2D2926] md:text-4xl">
          從選品、取連結到送進 Muse，
          <span className="inline-block bg-gradient-to-r from-[#C48B49] to-[#966428] bg-clip-text font-normal text-transparent">
            全程自動化接力
          </span>
        </h2>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
        {/* Bento 1 - Wide */}
        <div className="group rounded-2xl border border-[#C48B49]/20 bg-white p-8 shadow-xs transition-all duration-300 hover:border-[#C48B49]/50 hover:shadow-xl md:col-span-2">
          <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-xl bg-[#F7F4EE] text-[#C48B49]">
            <Globe2 className="h-5 w-5" />
          </div>
          <h3 className="text-xl font-medium text-[#2D2926]">
            四大聯盟平台一鍵選品，各自獨立儲存與排程
          </h3>
          <p className="mt-3 max-w-xl text-sm leading-relaxed font-light text-[#2D2926]/70">
            支援蝦皮分潤、聯盟網 Affiliates.One（MOMO / 酷澎 / PChome）、Amazon（美 / 日）與 Klook / KKday。
            每個平台擁有專屬的篩選條件、專屬 Muse 提示詞模板與獨立商品清單，切換平台完全不混雜。
          </p>
          <div id="platforms" className="mt-6 flex flex-wrap gap-2">
            {['蝦皮分潤', '聯盟網 Affiliates.One', 'Amazon 美/日', 'Klook / KKday'].map(
              (name) => (
                <span
                  key={name}
                  className="rounded-full border border-[#C48B49]/25 bg-[#F7F4EE] px-3.5 py-1 text-xs font-medium text-[#2D2926]/80"
                >
                  {name}
                </span>
              ),
            )}
          </div>
        </div>

        {/* Bento 2 - Tall Dark Accent */}
        <div className="group flex flex-col justify-between rounded-2xl border border-[#2D2926] bg-[#0F0F10] p-8 text-[#F7F4EE] shadow-xs transition-all duration-300 hover:shadow-xl md:row-span-2">
          <div>
            <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-xl bg-[#C48B49]/15 text-[#E2B778]">
              <Sparkles className="h-5 w-5" />
            </div>
            <h3 className="text-xl font-medium">直連 Meta Muse 自動上傳送出</h3>
            <p className="mt-3 text-sm leading-relaxed font-light text-[#F7F4EE]/70">
              抓完高分潤商品後，Link2Muse 會自動打開你的 <code className="text-[#E2B778]">muse.ai</code> 分頁，
              把編號好的商品圖與結構化文案包自動上傳並點擊送出，立刻開始生成 15 秒短影音與社群貼文。
            </p>
          </div>

          <div className="mt-8 space-y-2.5 rounded-xl border border-white/10 bg-white/5 p-4 text-xs text-[#F7F4EE]/80">
            <p className="font-medium text-[#E2B778]">一鍵測試模式</p>
            <p className="font-light leading-relaxed">
              選 1 項高分潤商品 → 取得專屬短連結 → 上傳圖片與提示詞給 Muse.ai，只要 1 顆按鈕就能完成。
            </p>
          </div>
        </div>

        {/* Bento 3 */}
        <div className="group rounded-2xl border border-[#C48B49]/20 bg-white p-8 shadow-xs transition-all duration-300 hover:border-[#C48B49]/50 hover:shadow-xl">
          <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-xl bg-[#F7F4EE] text-[#C48B49]">
            <CalendarClock className="h-5 w-5" />
          </div>
          <h3 className="text-lg font-medium text-[#2D2926]">錯峰排隊，每日自動跑</h3>
          <p className="mt-2.5 text-sm leading-relaxed font-light text-[#2D2926]/70">
            各平台可設定不同每日時間與開關；就算多平台設在同一分鐘，背景也會自動排隊依序執行，確保不撞車。
          </p>
        </div>

        {/* Bento 4 */}
        <div className="group rounded-2xl border border-[#C48B49]/20 bg-white p-8 shadow-xs transition-all duration-300 hover:border-[#C48B49]/50 hover:shadow-xl">
          <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-xl bg-[#F7F4EE] text-[#C48B49]">
            <Layers className="h-5 w-5" />
          </div>
          <h3 className="text-lg font-medium text-[#2D2926]">7 天去重記憶＋Webhook</h3>
          <p className="mt-2.5 text-sm leading-relaxed font-light text-[#2D2926]/70">
            自動排除最近 7 天抓過的商品，還可一鍵清除測試紀錄，並預留 Webhook 輸出接口串接 n8n / Make。
          </p>
          <div className="mt-4 inline-flex items-center gap-1.5 text-xs font-medium text-[#C48B49]">
            <Webhook className="h-3.5 w-3.5" />
            支援標準 JSON Webhook 輸出
          </div>
        </div>
      </div>
    </section>
  );
}
