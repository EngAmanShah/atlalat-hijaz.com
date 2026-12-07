/**
 * Icon names an editor can pick in the admin. Values are lucide-react
 * component names; labels are shown in the dashboard dropdown.
 * Kept free of React imports so payload.config can use it.
 */
export const ICON_OPTIONS = [
  { value: 'Building2', label: 'مبنى — Building' },
  { value: 'Building', label: 'برج — Tower' },
  { value: 'House', label: 'منزل / فيلا — House' },
  { value: 'Warehouse', label: 'مستودع — Warehouse' },
  { value: 'Factory', label: 'مصنع — Factory' },
  { value: 'Landmark', label: 'منشأة حكومية — Landmark' },
  { value: 'HardHat', label: 'خوذة — Hard hat' },
  { value: 'Construction', label: 'إنشاءات — Construction' },
  { value: 'Shovel', label: 'حفر — Excavation' },
  { value: 'Pickaxe', label: 'هدم — Demolition' },
  { value: 'Hammer', label: 'مطرقة — Hammer' },
  { value: 'Wrench', label: 'صيانة — Maintenance' },
  { value: 'PaintRoller', label: 'دهانات وتشطيب — Finishing' },
  { value: 'Ruler', label: 'مسطرة — Ruler' },
  { value: 'DraftingCompass', label: 'تصميم هندسي — Engineering' },
  { value: 'PenTool', label: 'تخطيط — Planning' },
  { value: 'Layers', label: 'طبقات — Layers' },
  { value: 'ClipboardCheck', label: 'إدارة مشاريع — Project management' },
  { value: 'ShieldCheck', label: 'سلامة / ضمان — Safety' },
  { value: 'BadgeCheck', label: 'معتمد — Certified' },
  { value: 'Award', label: 'جودة — Quality award' },
  { value: 'Gem', label: 'تميّز — Premium' },
  { value: 'Clock', label: 'التزام بالوقت — On time' },
  { value: 'Target', label: 'دقة — Precision' },
  { value: 'Handshake', label: 'شراكة — Partnership' },
  { value: 'Users', label: 'فريق — Team' },
  { value: 'Headset', label: 'دعم — Support' },
  { value: 'MessagesSquare', label: 'تواصل — Communication' },
  { value: 'KeyRound', label: 'تسليم مفتاح — Handover' },
  { value: 'Truck', label: 'معدات ونقل — Equipment' },
  { value: 'Lightbulb', label: 'كهرباء / أفكار — Electrical' },
  { value: 'Droplets', label: 'سباكة وعزل — Plumbing' },
  { value: 'Leaf', label: 'استدامة — Sustainability' },
  { value: 'Sparkles', label: 'تجديد — Renovation' },
  { value: 'TrendingUp', label: 'نمو — Growth' },
  { value: 'MapPin', label: 'موقع — Location' },
  { value: 'Phone', label: 'هاتف — Phone' },
  { value: 'Mail', label: 'بريد — Mail' },
] as const

export type IconName = (typeof ICON_OPTIONS)[number]['value']
