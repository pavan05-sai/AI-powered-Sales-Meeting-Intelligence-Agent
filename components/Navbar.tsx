"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

interface NavbarProps {
  isLive?: boolean;
  onEndMeeting?: () => void;
}

export default function Navbar({ isLive = false, onEndMeeting }: NavbarProps) {
  const pathname = usePathname();
  const isRecap = pathname === "/recap";

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 py-4 border-b border-[#1A1A1A] bg-black/95 backdrop-blur-sm">
      {/* Logo */}
      <Link href="/" className="flex items-center gap-2.5 group">
        <span className="w-2 h-2 rounded-full bg-white group-hover:shadow-[0_0_8px_rgba(255,255,255,0.8)] transition-all duration-300" />
        <span className="text-white font-semibold text-sm tracking-wider">DealSense</span>
      </Link>

      {/* Center status */}
      {isLive && (
        <div className="flex items-center gap-2">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-red-500" />
          </span>
          <span className="text-white text-[11px] font-mono tracking-[0.15em] uppercase">Live Session</span>
        </div>
      )}

      {isRecap && (
        <div className="flex items-center gap-2">
          <span className="text-gray-500 text-[11px] font-mono tracking-[0.15em]">MEETING COMPLETE</span>
          <span className="text-white text-xs">✓</span>
        </div>
      )}

      {!isLive && !isRecap && <div />}

      {/* Right action */}
      {isLive && onEndMeeting ? (
        <button
          onClick={onEndMeeting}
          className="px-4 py-2 text-[11px] font-medium border border-[#333333] text-gray-400 hover:border-white hover:text-white transition-all duration-200 rounded-[6px] tracking-wide"
        >
          End Meeting
        </button>
      ) : isRecap ? (
        <Link
          href="/"
          className="px-4 py-2 text-[11px] font-medium border border-[#333333] text-gray-400 hover:border-white hover:text-white transition-all duration-200 rounded-[6px] tracking-wide"
        >
          New Session
        </Link>
      ) : (
        <Link
          href="/session"
          className="px-4 py-2 text-[11px] font-medium bg-white text-black hover:bg-gray-200 transition-colors duration-200 rounded-[6px] tracking-wide"
        >
          Start
        </Link>
      )}
    </nav>
  );
}
