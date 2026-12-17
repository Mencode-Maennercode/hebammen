/**
 * ============================================================================
 *  HEBAMMEN-WEBSITE – Menü „🚀 Website veröffentlichen" im Google Sheet
 * ============================================================================
 *
 *  Dieses Script ist DIREKT an das Sheet „Hebammen" gebunden
 *  (Sheet → Erweiterungen → Apps Script, Projekt „Website veröffentlichen").
 *
 *  Warum getrennt von Code.gs?
 *  Code.gs ist ein eigenständiges Projekt von heidenreich89 (Web-App für die
 *  Inhalte + automatisches Veröffentlichen). Menüs aus so einem Projekt
 *  funktionieren nur für dessen Eigentümer – alle anderen bekamen
 *  „PERMISSION_DENIED". Ein gebundenes Script dürfen dagegen alle nutzen,
 *  die das Sheet bearbeiten dürfen.
 *
 *  Voraussetzung: Skripteigenschaft GITHUB_TOKEN (Projekteinstellungen →
 *  Skripteigenschaften), gleicher Token wie im Code.gs-Projekt.
 *
 *  Texte bewusst ohne Fachbegriffe – das Menü nutzen die Hebammen.
 *
 *  @OnlyCurrentDoc
 * ============================================================================
 */

function onOpen() {
  SpreadsheetApp.getUi()
    .createMenu('🚀 Website veröffentlichen')
    .addItem('Änderungen jetzt veröffentlichen', 'websiteVeroeffentlichen')
    .addToUi();
}

function websiteVeroeffentlichen() {
  var ui = SpreadsheetApp.getUi();
  var token = PropertiesService.getScriptProperties().getProperty('GITHUB_TOKEN');
  if (!token) {
    ui.alert('Noch nicht eingerichtet',
      'Das Veröffentlichen ist noch nicht fertig eingerichtet. Bitte Dennis Bescheid geben.',
      ui.ButtonSet.OK);
    return;
  }

  var code = 0;
  try {
    code = UrlFetchApp.fetch(
      'https://api.github.com/repos/Mencode-Maennercode/hebammen/actions/workflows/deploy.yml/dispatches',
      {
        method: 'post',
        contentType: 'application/json',
        muteHttpExceptions: true,
        headers: {
          'Authorization': 'Bearer ' + token,
          'Accept': 'application/vnd.github+json',
          'X-GitHub-Api-Version': '2022-11-28',
        },
        payload: JSON.stringify({ ref: 'master' }),
      }
    ).getResponseCode();
  } catch (err) {
    Logger.log('Veröffentlichen fehlgeschlagen: ' + err);
  }

  if (code === 204) {
    ui.alert('✅ Wird veröffentlicht',
      'Deine Änderungen sind in etwa 3 Minuten auf der Website zu sehen.',
      ui.ButtonSet.OK);
  } else {
    Logger.log('Veröffentlichen fehlgeschlagen, Antwort-Code: ' + code);
    ui.alert('Das hat leider nicht geklappt',
      'Bitte in ein paar Minuten noch einmal versuchen. Wenn es wieder nicht klappt, bitte Dennis Bescheid geben.',
      ui.ButtonSet.OK);
  }
}
