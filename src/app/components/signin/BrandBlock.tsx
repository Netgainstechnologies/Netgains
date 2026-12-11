import netgainsLogo from "@/assets/a3f4e27285049d68939f3fb5b401c7e8f710b34f.png";

export function BrandBlock() {
  return (
    <div className="flex items-center gap-3">
      {/* NetGains Logo */}
      <img 
        src={netgainsLogo} 
        alt="NetGains - Making iT Simple" 
        width={804}
        height={354}
        className="h-20 w-auto object-contain sm:h-24"
      />
    </div>
  );
}
