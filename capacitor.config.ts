import type { CapacitorConfig } from "@capacitor/cli"

const config: CapacitorConfig = {
  appId: "com.orazchollaev.invictusnationalmanager",
  appName: "Invictus: National Manager",
  webDir: "dist",
  backgroundColor: "#16181f",
  android: {
    backgroundColor: "#16181f",
  },
  plugins: {
    // Without the provider listed here signInWithGoogle fails as "not enabled".
    FirebaseAuthentication: {
      providers: ["google.com"],
    },
  },
}

export default config
