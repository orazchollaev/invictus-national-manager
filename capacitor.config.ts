import type { CapacitorConfig } from "@capacitor/cli"

const config: CapacitorConfig = {
  appId: "com.orazchollaev.invictusnationalmanager",
  appName: "Invictus: National Manager",
  webDir: "dist",
  backgroundColor: "#0f1820",
  android: {
    backgroundColor: "#0f1820",
  },
  plugins: {
    // Without the provider listed here signInWithGoogle fails as "not enabled".
    FirebaseAuthentication: {
      providers: ["google.com"],
    },
  },
}

export default config
