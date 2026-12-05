module.exports = () => ({
  type: "watch-widget",
  name: "BsiBotWatchComplication",
  displayName: "BsiBot",
  bundleIdentifier: ".watchkitapp.widgets",
  deploymentTarget: "10.0",
  entitlements: {
    "com.apple.security.application-groups": ["group.run.bsibot.mobile"],
    "keychain-access-groups": ["$(AppIdentifierPrefix)run.bsibot.mobile.watch"],
    "aps-environment": "development",
  },
  colors: {
    $accent: "#007CF7",
    $widgetBackground: "#000000",
  },
});
