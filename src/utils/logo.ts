const FALLBACK_LOGO = '/lion-logo.svg'

export async function getLogoUrl(): Promise<string> {
  return FALLBACK_LOGO
}
