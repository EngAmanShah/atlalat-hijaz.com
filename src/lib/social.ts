export const SOCIAL_PLATFORM_OPTIONS = [
  { label: 'WhatsApp', value: 'whatsapp' },
  { label: 'X (Twitter)', value: 'x' },
  { label: 'Instagram', value: 'instagram' },
  { label: 'TikTok', value: 'tiktok' },
  { label: 'Snapchat', value: 'snapchat' },
  { label: 'LinkedIn', value: 'linkedin' },
  { label: 'Facebook', value: 'facebook' },
  { label: 'YouTube', value: 'youtube' },
]

export const socialLabel = (platform: string) =>
  SOCIAL_PLATFORM_OPTIONS.find((p) => p.value === platform)?.label ?? platform
