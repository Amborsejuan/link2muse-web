import { useState } from 'react';
import { ChevronDown } from 'lucide-react';

const FAQS = [
  {
    q: '訂閱後怎麼在 Chrome 擴充功能裡啟用？',
    a: '在 Polar 完成付款後，系統會立刻寄送一組授權碼（License Key）。打開 Link2Muse 側邊欄右上角「免費 / 升級」，貼上授權碼按啟用即可立即解鎖對應方案。',
  },
  {
    q: '需要把我的蝦皮或聯盟網帳號密碼交給你們嗎？',
    a: '完全不需要。Link2Muse 直接在你自己登入的 Chrome 瀏覽器分頁內運作，所有帳號登入狀態與資料都只留在你的本機電腦，不會上傳任何帳號密碼。',
  },
  {
    q: 'Single 單平台版之後可以更換綁定平台或升級嗎？',
    a: '可以！Single 方案用戶隨時可在授權管理彈窗內切換綁定的 1 個平台；若需要多平台同時排程，也可隨時於 Polar Customer Portal 升級為 All-Access 全平台版。',
  },
  {
    q: '包月與包年方案可以隨時取消訂閱嗎？',
    a: '可以，隨時都能透過 Polar 買家自助後台一鍵取消續訂，已付款週期內的權益仍會保留至當期結束。',
  },
];

export function FAQ() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <section id="faq" className="mx-auto max-w-4xl px-6 py-24">
      <div className="mb-12 text-center">
        <span className="text-xs font-medium tracking-[0.28em] text-[#C48B49] uppercase">
          FAQ
        </span>
        <h2 className="mt-3 text-3xl font-light tracking-tight text-[#2D2926]">
          常見問題
        </h2>
      </div>

      <div className="space-y-3">
        {FAQS.map((item, idx) => {
          const isOpen = openIdx === idx;
          return (
            <div
              key={item.q}
              className="rounded-2xl border border-[#C48B49]/20 bg-white transition-all duration-300"
            >
              <button
                type="button"
                onClick={() => setOpenIdx(isOpen ? null : idx)}
                className="flex w-full items-center justify-between px-6 py-5 text-left"
              >
                <span className="text-sm font-medium text-[#2D2926]">{item.q}</span>
                <ChevronDown
                  className={`h-4 w-4 shrink-0 text-[#C48B49] transition-transform duration-300 ${
                    isOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>
              {isOpen && (
                <div className="border-t border-[#C48B49]/10 px-6 py-4 text-xs leading-relaxed font-light text-[#2D2926]/75">
                  {item.a}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
