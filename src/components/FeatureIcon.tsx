import {
  Award, BadgeCheck, BadgeDollarSign, Ban, BatteryCharging, Car, CheckCircle2, ClipboardList, CloudRain,
  DoorOpen, Hammer, Home, KeyRound, Link2, Lock, MapPin, OctagonAlert, Phone, Plug, RefreshCw, Repeat,
  Ruler, Scale, Search, ShieldCheck, Siren, Smartphone, Thermometer, TriangleAlert, Trophy, Truck, VolumeX,
  Wind, Wrench, Zap, type LucideIcon, type LucideProps,
} from "lucide-react";

/**
 * Page data marks feature icons with an emoji ("⚡", "🛡️"…) because it reads naturally in the data
 * files; the site renders the matching line icon instead, which looks consistent and sharp everywhere.
 */
const ICONS: Record<string, LucideIcon> = {
  "🛡": ShieldCheck,
  "⚡": Zap,
  "📍": MapPin,
  "💰": BadgeDollarSign,
  "🔍": Search,
  "🔧": Wrench,
  "🔇": VolumeX,
  "📱": Smartphone,
  "🔗": Link2,
  "📋": ClipboardList,
  "💯": BadgeCheck,
  "🏠": Home,
  "🏡": Home,
  "🌧": CloudRain,
  "🛠": Hammer,
  "🛑": OctagonAlert,
  "🚫": Ban,
  "🚪": DoorOpen,
  "🚨": Siren,
  "🚚": Truck,
  "🚗": Car,
  "🔒": Lock,
  "🔑": KeyRound,
  "🔌": Plug,
  "🔋": BatteryCharging,
  "🔄": RefreshCw,
  "🔁": Repeat,
  "📞": Phone,
  "📐": Ruler,
  "💥": TriangleAlert,
  "🏆": Trophy,
  "🏅": Award,
  "🌡": Thermometer,
  "🌀": Wind,
  "✅": CheckCircle2,
  "⚖": Scale,
};

export default function FeatureIcon({ emoji, ...props }: { emoji: string } & LucideProps) {
  const Icon = ICONS[emoji.replace(/️/g, "").trim()] ?? CheckCircle2;
  return <Icon aria-hidden="true" {...props} />;
}
