"use client";
import { useLanguage } from "@/lib/LanguageContext";

export default function TickerSection() {
  const { t } = useLanguage();
  const items = [t("tick1"),t("tick2"),t("tick3"),t("tick4"),t("tick5"),t("tick6"),t("tick7"),t("tick8")];
  const doubled = [...items, ...items];
  const simulatedOrders = [
    "PRE-ORDER #48526",
    "PRE-ORDER #42029",
    "PRE-ORDER #51784",
    "PRE-ORDER #39210",
    "PRE-ORDER #60877",
    "PRE-ORDER #44135",
    "PRE-ORDER #57391",
    "PRE-ORDER #46602",
  ];
  const simulatedBlocks = [
    "291,802,426",
    "291,802,507",
    "291,802,591",
    "291,802,664",
    "291,802,741",
    "291,802,830",
    "291,802,914",
    "291,803,002",
  ];
  const liveOrders = simulatedOrders.map((order, i) => `${order} CONFIRMED · BLOCK ${simulatedBlocks[i]}`);
  const liveDoubled = [...liveOrders, ...liveOrders];

  return (
    <div className="relative overflow-hidden" style={{ background:"linear-gradient(90deg,#9945FF,#14F195,#FF2D78,#9945FF)", backgroundSize:"300% 100%", animation:"shimmer 6s linear infinite" }}>
      <div className="py-3">
      <div className="ticker-wrap">
        <div className="ticker-inner">
          {doubled.map((item, i) => (
            <span key={i} className="inline-flex items-center gap-4 px-8 text-black font-bold text-sm tracking-wider uppercase whitespace-nowrap">
              {item}<span className="text-black opacity-40">◆</span>
            </span>
          ))}
        </div>
      </div>
      </div>

      <div className="py-2 border-t border-black/20" style={{ background:"rgba(5,5,16,0.78)" }}>
        <div className="ticker-wrap">
          <div className="ticker-inner-slow">
            {liveDoubled.map((item, i) => {
              const [left, right] = item.split(" CONFIRMED ");
              return (
                <span key={i} className="inline-flex items-center gap-3 px-7 text-[11px] text-white/85 font-semibold tracking-[0.22em] uppercase whitespace-nowrap">
                  <span>{left}</span>
                  <span className="text-[#14F195] font-extrabold">CONFIRMED</span>
                  <span>{right}</span>
                  <span className="text-[#14F195]/40">◆</span>
                </span>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
