package com.orazchollaev.invictusnationalmanager;

import android.os.Build;
import android.os.Bundle;
import android.os.SystemClock;
import android.view.ViewGroup;
import android.webkit.RenderProcessGoneDetail;
import android.webkit.WebView;
import androidx.core.graphics.Insets;
import androidx.core.view.ViewCompat;
import androidx.core.view.WindowCompat;
import androidx.core.view.WindowInsetsCompat;
import com.getcapacitor.BridgeActivity;
import com.getcapacitor.WebViewListener;
import com.google.firebase.crashlytics.FirebaseCrashlytics;
import java.util.Locale;

public class MainActivity extends BridgeActivity {
  /** When the renderer last died, across recreations: a second death soon after gives up. */
  private static long lastRendererGone = 0;

  private static final long RENDERER_RETRY_MS = 30_000;

  @Override
  public void onCreate(Bundle savedInstanceState) {
    super.onCreate(savedInstanceState);

    // targetSdk 35+ always draws edge-to-edge, and Android's WebView only maps
    // display-cutout insets into CSS env() — the status/navigation bar insets
    // never reach it. Without this, --safe-area-inset-* (assets/style/variables.css)
    // falls back to 0 until something else happens to trigger a relayout, which
    // is what showed up as content jumping at the top/bottom edges. Measure the
    // real insets natively instead and mirror them onto <html> ourselves.
    WindowCompat.setDecorFitsSystemWindows(getWindow(), false);

    ViewCompat.setOnApplyWindowInsetsListener(
        getWindow().getDecorView(),
        (view, insets) -> {
          Insets bars =
              insets.getInsets(
                  WindowInsetsCompat.Type.systemBars() | WindowInsetsCompat.Type.displayCutout());
          applyInsets(bars);
          return insets;
        });

    if (getBridge() != null) getBridge().addWebViewListener(new RendererGuard());
  }

  /**
   * The WebView's renderer is a separate process the system kills first when memory runs
   * low. Unhandled, WebView then takes the whole app down with it (the native crash in
   * libwebviewchromium). Instead the dead WebView is dropped and the activity rebuilt, so
   * the game reloads and resumes the last save. A renderer that dies again straight away
   * would loop, so a second death within RENDERER_RETRY_MS closes the activity.
   */
  private class RendererGuard extends WebViewListener {
    @Override
    public boolean onRenderProcessGone(WebView view, RenderProcessGoneDetail detail) {
      boolean crashed = Build.VERSION.SDK_INT >= Build.VERSION_CODES.O && detail.didCrash();
      try {
        FirebaseCrashlytics.getInstance()
            .recordException(
                new IllegalStateException(
                    crashed ? "WebView renderer crashed" : "WebView renderer killed for memory"));
      } catch (Exception ignored) {
        // reporting must never become a second failure
      }

      ViewGroup parent = (ViewGroup) view.getParent();
      if (parent != null) parent.removeView(view);
      view.destroy();

      long now = SystemClock.elapsedRealtime();
      boolean again = lastRendererGone != 0 && now - lastRendererGone < RENDERER_RETRY_MS;
      lastRendererGone = now;
      if (again) finish();
      else recreate();
      return true;
    }
  }

  private void applyInsets(Insets bars) {
    WebView webView = getBridge() != null ? getBridge().getWebView() : null;
    if (webView == null) return;

    float density = getResources().getDisplayMetrics().density;
    String js =
        String.format(
            Locale.US,
            "document.documentElement.style.setProperty('--safe-area-inset-top','%.2fpx');"
                + "document.documentElement.style.setProperty('--safe-area-inset-bottom','%.2fpx');"
                + "document.documentElement.style.setProperty('--safe-area-inset-left','%.2fpx');"
                + "document.documentElement.style.setProperty('--safe-area-inset-right','%.2fpx');",
            bars.top / density,
            bars.bottom / density,
            bars.left / density,
            bars.right / density);

    webView.post(() -> webView.evaluateJavascript(js, null));
  }
}
