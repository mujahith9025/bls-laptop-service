import type { DeviceCategoryId } from "@/types/business";

interface ServiceDiagramProps {
  category: DeviceCategoryId;
  title: string;
}

export function ServiceDiagram({ category, title }: ServiceDiagramProps) {
  if (category === "laptop") {
    return (
      <svg
        viewBox="0 0 480 280"
        className="w-full h-auto"
        role="img"
        aria-label={title}
      >
        <rect width="480" height="280" rx="16" fill="#0D1320" stroke="#1E293B" />
        {/* Laptop Chassis Frame */}
        <rect x="64" y="42" width="352" height="196" rx="12" fill="#060911" stroke="#0D4A8F" strokeWidth="1.5" />
        {/* Logic Board */}
        <rect x="86" y="64" width="308" height="92" rx="6" fill="#0A2342" stroke="#0095D9" strokeWidth="1.2" />
        {/* CPU / GPU Dies */}
        <rect x="176" y="88" width="44" height="38" rx="4" fill="#151E30" stroke="#F2C924" strokeWidth="1.2" />
        <rect x="242" y="90" width="38" height="34" rx="4" fill="#151E30" stroke="#22B8F0" strokeWidth="1.2" />
        {/* Copper Heatpipes */}
        <path d="M122 86 C150 86, 165 104, 198 106 L262 106" fill="none" stroke="#D97736" strokeWidth="4" strokeLinecap="round" />
        {/* Radial Blower Fan */}
        <circle cx="118" cy="108" r="24" fill="#060911" stroke="#22B8F0" strokeWidth="1.5" />
        <circle cx="118" cy="108" r="9" fill="#0D4A8F" />
        {/* SO-DIMM & NVMe */}
        <rect x="298" y="82" width="76" height="14" rx="2" fill="#1D6FD1" opacity="0.7" />
        <rect x="298" y="104" width="76" height="14" rx="2" fill="#1D6FD1" opacity="0.7" />
        <rect x="298" y="128" width="84" height="16" rx="2" fill="#151E30" stroke="#F2C924" />
        {/* Multi-Cell Battery */}
        <rect x="92" y="170" width="90" height="48" rx="4" fill="#151E30" stroke="#1E293B" />
        <rect x="195" y="170" width="90" height="48" rx="4" fill="#151E30" stroke="#1E293B" />
        <rect x="298" y="170" width="90" height="48" rx="4" fill="#151E30" stroke="#1E293B" />
        {/* Technical Labels */}
        <text x="90" y="54" fill="#22B8F0" fontSize="10" fontFamily="monospace">FAN · HEATPIPES · LOGIC PCB</text>
        <text x="92" y="230" fill="#9AA8C0" fontSize="10" fontFamily="monospace">3-CELL BATTERY BUS · PORT RAILS · HINGES</text>
      </svg>
    );
  }

  if (category === "desktop") {
    return (
      <svg viewBox="0 0 480 280" className="w-full h-auto" role="img" aria-label={title}>
        <rect width="480" height="280" rx="16" fill="#0D1320" stroke="#1E293B" />
        {/* Tower Enclosure */}
        <rect x="112" y="28" width="256" height="224" rx="10" fill="#060911" stroke="#0D4A8F" strokeWidth="1.5" />
        {/* ATX Motherboard */}
        <rect x="134" y="48" width="160" height="142" rx="4" fill="#0A2342" stroke="#0095D9" strokeWidth="1.2" />
        {/* CPU Socket & Cooler */}
        <circle cx="198" cy="96" r="24" fill="#151E30" stroke="#22B8F0" strokeWidth="1.5" />
        <rect x="238" y="68" width="8" height="54" rx="1" fill="#22B8F0" opacity="0.8" />
        <rect x="250" y="68" width="8" height="54" rx="1" fill="#22B8F0" opacity="0.8" />
        {/* PCIe Discrete GPU */}
        <rect x="142" y="142" width="144" height="28" rx="4" fill="#151E30" stroke="#F2C924" strokeWidth="1.3" />
        {/* PSU Shroud Bottom */}
        <rect x="134" y="200" width="128" height="38" rx="4" fill="#151E30" stroke="#1E293B" />
        {/* Storage Bays + Intake Flow */}
        <rect x="308" y="56" width="44" height="24" rx="3" fill="#151E30" stroke="#1D6FD1" />
        <rect x="308" y="88" width="44" height="24" rx="3" fill="#151E30" stroke="#1D6FD1" />
        <path d="M352 156 L300 156" stroke="#22B8F0" strokeWidth="1.8" strokeDasharray="4 4" />
        <path d="M352 184 L300 184" stroke="#22B8F0" strokeWidth="1.8" strokeDasharray="4 4" />
        <text x="134" y="248" fill="#9AA8C0" fontSize="10" fontFamily="monospace">ATX BOARD · PCIe GPU · PSU RAILS · INTAKE FLOW</text>
      </svg>
    );
  }

  if (category === "custom-pc") {
    return (
      <svg viewBox="0 0 480 280" className="w-full h-auto" role="img" aria-label={title}>
        <rect width="480" height="280" rx="16" fill="#0D1320" stroke="#1E293B" />
        {/* 4 Workload Planning Blocks */}
        <rect x="42" y="42" width="184" height="86" rx="8" fill="#060911" stroke="#22B8F0" strokeWidth="1.3" />
        <rect x="254" y="42" width="184" height="86" rx="8" fill="#060911" stroke="#F2C924" strokeWidth="1.3" />
        <rect x="42" y="152" width="184" height="86" rx="8" fill="#060911" stroke="#1D6FD1" strokeWidth="1.3" />
        <rect x="254" y="152" width="184" height="86" rx="8" fill="#060911" stroke="#10B981" strokeWidth="1.3" />
        {/* Bus Connectors */}
        <path d="M226 85 L254 85 M134 128 L134 152 M346 128 L346 152 M226 195 L254 195" stroke="#0095D9" strokeWidth="1.8" />
        <text x="60" y="76" fill="#22B8F0" fontSize="11" fontFamily="monospace">01 / WORKLOAD</text>
        <text x="60" y="98" fill="#F4F6FA" fontSize="12" fontFamily="sans-serif">Gaming · Edit · Code</text>
        <text x="272" y="76" fill="#F2C924" fontSize="11" fontFamily="monospace">02 / SILICON MATCH</text>
        <text x="272" y="98" fill="#F4F6FA" fontSize="12" fontFamily="sans-serif">CPU + GPU Balance</text>
        <text x="60" y="186" fill="#9AA8C0" fontSize="11" fontFamily="monospace">03 / COOLING &amp; PSU</text>
        <text x="60" y="208" fill="#F4F6FA" fontSize="12" fontFamily="sans-serif">Thermal &amp; Power Headroom</text>
        <text x="272" y="186" fill="#10B981" fontSize="11" fontFamily="monospace">04 / QUOTE APPROVAL</text>
        <text x="272" y="208" fill="#F4F6FA" fontSize="12" fontFamily="sans-serif">Budget-Aligned Assembly</text>
      </svg>
    );
  }

  if (category === "mobile") {
    return (
      <svg viewBox="0 0 480 280" className="w-full h-auto" role="img" aria-label={title}>
        <rect width="480" height="280" rx="16" fill="#0D1320" stroke="#1E293B" />
        {/* Exploded 3 Layers of Smartphone */}
        <rect x="78" y="44" width="96" height="192" rx="14" fill="#060911" stroke="#22B8F0" strokeWidth="1.5" />
        <rect x="192" y="44" width="96" height="192" rx="14" fill="#0A2342" stroke="#0095D9" strokeWidth="1.3" />
        <rect x="306" y="44" width="96" height="192" rx="14" fill="#151E30" stroke="#F2C924" strokeWidth="1.3" />
        {/* Layer Details */}
        <rect x="88" y="60" width="76" height="156" rx="6" fill="#0D4A8F" opacity="0.35" />
        <rect x="206" y="62" width="68" height="44" rx="4" fill="#060911" stroke="#22B8F0" />
        <rect x="206" y="116" width="68" height="72" rx="4" fill="#151E30" stroke="#1E293B" />
        <rect x="218" y="198" width="44" height="22" rx="3" fill="#151E30" stroke="#F2C924" />
        <circle cx="332" cy="74" r="10" fill="#060911" stroke="#22B8F0" />
        <circle cx="356" cy="74" r="8" fill="#060911" stroke="#22B8F0" />
        <text x="86" y="256" fill="#22B8F0" fontSize="10" fontFamily="monospace">DISPLAY GLASS</text>
        <text x="196" y="256" fill="#9AA8C0" fontSize="10" fontFamily="monospace">LOGIC &amp; BATTERY</text>
        <text x="312" y="256" fill="#F2C924" fontSize="10" fontFamily="monospace">CHARGING &amp; CHASSIS</text>
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 480 280" className="w-full h-auto" role="img" aria-label={title}>
      <rect width="480" height="280" rx="16" fill="#0D1320" stroke="#1E293B" />
      {/* Tablet Chassis */}
      <rect x="74" y="40" width="332" height="200" rx="16" fill="#060911" stroke="#0095D9" strokeWidth="1.5" />
      <rect x="92" y="56" width="296" height="168" rx="8" fill="#0A2342" opacity="0.45" stroke="#1E293B" />
      {/* Dual-Cell Battery & Logic Strip */}
      <rect x="114" y="78" width="112" height="124" rx="6" fill="#151E30" stroke="#1D6FD1" />
      <rect x="254" y="78" width="112" height="124" rx="6" fill="#151E30" stroke="#1D6FD1" />
      <rect x="232" y="74" width="16" height="132" rx="3" fill="#0D1320" stroke="#F2C924" />
      <text x="110" y="258" fill="#9AA8C0" fontSize="10" fontFamily="monospace">DIGITIZER PANEL · DUAL BATTERY CELLS · LOGIC BUS</text>
    </svg>
  );
}
