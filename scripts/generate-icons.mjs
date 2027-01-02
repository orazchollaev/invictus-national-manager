/**
 * Draws every icon from assets/logo.svg (and logo-mono.svg for Android's themed icons):
 * the web ones in public/ and, when the android project is there, its launcher and splash.
 */
import { copyFileSync, existsSync, mkdirSync, rmSync, writeFileSync } from "node:fs"
import { createRequire } from "node:module"
import { dirname, resolve } from "node:path"

const root = resolve(import.meta.dirname, "..")
const require = createRequire(import.meta.url)
// sharp comes with @capacitor/assets, so it is not a dependency of its own.
const sharp = createRequire(require.resolve("@capacitor/assets/package.json"))("sharp")
const LOGO = resolve(root, "assets/logo.svg")
const MONO = resolve(root, "assets/logo-mono.svg")
/** Ground of the icon: the page's white, and --surface of the dark theme. */
const GROUND = { values: "#FFFFFF", "values-night": "#18242F" }

/** The logo on a clear square, taking `share` of its width. */
async function draw(source, size, share, file) {
  const inner = Math.round(size * share)
  const logo = await sharp(source, { density: 300 }).resize(inner).png().toBuffer()
  const image = sharp({
    create: { width: size, height: size, channels: 4, background: "#0000" },
  }).composite([{ input: logo }])
  mkdirSync(dirname(file), { recursive: true })
  await (file.endsWith(".webp") ? image.webp({ quality: 92 }) : image.png()).toFile(file)
}

copyFileSync(LOGO, resolve(root, "public/favicon.svg"))
await draw(LOGO, 512, 1, resolve(root, "public/logo.webp"))

const res = resolve(root, "android/app/src/main/res")
if (existsSync(res)) {
  // An adaptive icon is 108dp and launchers may cut it to the middle 66dp.
  for (const [dpi, scale] of Object.entries({
    mdpi: 1,
    hdpi: 1.5,
    xhdpi: 2,
    xxhdpi: 3,
    xxxhdpi: 4,
  })) {
    const dir = resolve(res, `mipmap-${dpi}`)
    await draw(LOGO, 108 * scale, 64 / 108, resolve(dir, "ic_launcher_foreground.png"))
    await draw(MONO, 108 * scale, 56 / 108, resolve(dir, "ic_launcher_monochrome.png"))
  }
  // The splash shows its icon at 288dp, cut to the middle 192dp.
  await draw(LOGO, 1152, 0.58, resolve(res, "drawable-nodpi/splash_icon.webp"))

  const icon = `<?xml version="1.0" encoding="utf-8"?>
<adaptive-icon xmlns:android="http://schemas.android.com/apk/res/android">
    <background android:drawable="@color/ic_launcher_background" />
    <foreground android:drawable="@mipmap/ic_launcher_foreground" />
    <monochrome android:drawable="@mipmap/ic_launcher_monochrome" />
</adaptive-icon>
`
  for (const name of ["ic_launcher", "ic_launcher_round"])
    writeFileSync(resolve(res, `mipmap-anydpi-v26/${name}.xml`), icon)
  for (const [dir, color] of Object.entries(GROUND)) {
    mkdirSync(resolve(res, dir), { recursive: true })
    writeFileSync(
      resolve(res, dir, "ic_launcher_background.xml"),
      `<?xml version="1.0" encoding="utf-8"?>
<resources>
    <color name="ic_launcher_background">${color}</color>
</resources>
`
    )
  }
  rmSync(resolve(res, "mipmap-ldpi"), { recursive: true, force: true })
}
