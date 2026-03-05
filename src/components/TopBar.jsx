export default function TopBar() {
  return (
    <div className="w-full h-[32px] flex items-center justify-between px-4 text-black text-sm font-medium">
      
      {/* Time */}
      <span>16:04</span>

      {/* Icons */}
      <div className="flex items-center gap-2">
        {/* Signal */}
        <div className="flex gap-[2px]">
          <span className="w-[2px] h-[6px] bg-black"></span>
          <span className="w-[2px] h-[8px] bg-black"></span>
          <span className="w-[2px] h-[10px] bg-black"></span>
          <span className="w-[2px] h-[12px] bg-black"></span>
        </div>

        {/* WiFi */}
        <span className="text-xs">📶</span>

        {/* Battery */}
        <span className="text-xs">🔋</span>
      </div>
    </div>
  );
}