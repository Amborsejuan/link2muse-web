export function Footer() {
  return (
    <footer className="border-t border-[#C48B49]/15 bg-[#0F0F10] px-6 py-12 text-[#F7F4EE]">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 text-center sm:flex-row sm:text-left">
        <div>
          <p className="text-sm font-semibold tracking-wider">LINK2MUSE</p>
          <p className="mt-1 text-xs font-light text-[#F7F4EE]/55">
            跨平台聯盟行銷自動選品 × Meta Muse 短影音助手
          </p>
        </div>
        <p className="text-xs font-light text-[#F7F4EE]/45">
          © {new Date().getFullYear()} Link2Muse · Powered by Polar.sh
        </p>
      </div>
    </footer>
  );
}
