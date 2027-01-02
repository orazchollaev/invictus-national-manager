import { Capacitor } from "@capacitor/core"
import { luminance } from "@/shared/lib/colors"

/**
 * Native status-bar tint. The strip behind it is the top of the shirt (base.css), so it
 * takes the kit's colour and its icons turn dark or light to stay readable on it.
 */
export async function setStatusBar(color: string) {
  if (!Capacitor.isNativePlatform()) return
  try {
    const { StatusBar, Style } = await import("@capacitor/status-bar")
    await StatusBar.setBackgroundColor({ color })
    await StatusBar.setStyle({ style: luminance(color) > 0.35 ? Style.Light : Style.Dark })
  } catch {
    // ignore — status bar API unavailable
  }
}
