module.exports = () => ({
  type: "watch",
  name: "BsiBotWatch",
  displayName: "BsiBot",
  bundleIdentifier: ".watchkitapp",
  deploymentTarget: "10.0",
  icon: "../../assets/icons/app-icon.png",
  frameworks: ["WatchConnectivity", "WidgetKit", "AVFoundation"],
  entitlements: {
    "com.apple.security.application-groups": ["group.run.bsibot.mobile"],
    "keychain-access-groups": ["$(AppIdentifierPrefix)run.bsibot.mobile.watch"],
  },
  colors: {
    $accent: "#FFFFFF",
  },
});
