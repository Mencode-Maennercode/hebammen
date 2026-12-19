<?php
// Erzeugt das Einrichtungsprofil fuer Apple Mail (iPhone, iPad, Mac).
// Enthaelt nie ein Passwort: das Geraet fragt beim Installieren danach.
const DOMAIN = 'hebammen-marienhospital-bonn.de';
const SERVER = 'mx9849.netcup.net';

$name = strtolower(trim((string)($_GET['name'] ?? '')));
if (!preg_match('/\A[a-z0-9](?:[a-z0-9._-]{0,62}[a-z0-9])?\z/', $name)) {
    http_response_code(400);
    header('Content-Type: text/plain; charset=utf-8');
    exit('Die E-Mail-Adresse stimmt nicht. Bitte gehen Sie zurück und prüfen Sie die Eingabe.');
}
$mail = $name . '@' . DOMAIN;
// Gleiche Adresse = gleiche Kennung: erneutes Laden ersetzt das Profil statt es zu verdoppeln
$uuid = function (string $zweck) use ($mail): string {
    $h = md5($zweck . '|' . $mail);
    return strtoupper(vsprintf('%s-%s-%s-%s-%s', [substr($h, 0, 8), substr($h, 8, 4), substr($h, 12, 4), substr($h, 16, 4), substr($h, 20)]));
};
$kennung = 'de.hebammen-marienhospital-bonn.mail.' . $name;

header('Content-Type: application/x-apple-aspen-config');
header('Content-Disposition: attachment; filename="Hebammen-Mail.mobileconfig"');
header('Cache-Control: no-store');
echo '<?xml version="1.0" encoding="UTF-8"?>', "\n";
?>
<!DOCTYPE plist PUBLIC "-//Apple//DTD PLIST 1.0//EN" "http://www.apple.com/DTDs/PropertyList-1.0.dtd">
<plist version="1.0">
<dict>
  <key>PayloadContent</key>
  <array>
    <dict>
      <key>EmailAccountDescription</key><string>Hebammen</string>
      <key>EmailAccountType</key><string>EmailTypeIMAP</string>
      <key>EmailAddress</key><string><?= $mail ?></string>
      <key>IncomingMailServerAuthentication</key><string>EmailAuthPassword</string>
      <key>IncomingMailServerHostName</key><string><?= SERVER ?></string>
      <key>IncomingMailServerPortNumber</key><integer>993</integer>
      <key>IncomingMailServerUseSSL</key><true/>
      <key>IncomingMailServerUsername</key><string><?= $mail ?></string>
      <key>OutgoingMailServerAuthentication</key><string>EmailAuthPassword</string>
      <key>OutgoingMailServerHostName</key><string><?= SERVER ?></string>
      <key>OutgoingMailServerPortNumber</key><integer>465</integer>
      <key>OutgoingMailServerUseSSL</key><true/>
      <key>OutgoingMailServerUsername</key><string><?= $mail ?></string>
      <key>OutgoingPasswordSameAsIncomingPassword</key><true/>
      <key>PayloadDisplayName</key><string>E-Mail <?= $mail ?></string>
      <key>PayloadIdentifier</key><string><?= $kennung ?>.konto</string>
      <key>PayloadType</key><string>com.apple.mail.managed</string>
      <key>PayloadUUID</key><string><?= $uuid('konto') ?></string>
      <key>PayloadVersion</key><integer>1</integer>
    </dict>
  </array>
  <key>PayloadDescription</key><string>Richtet <?= $mail ?> in Apple Mail ein.</string>
  <key>PayloadDisplayName</key><string>Hebammen E-Mail</string>
  <key>PayloadIdentifier</key><string><?= $kennung ?></string>
  <key>PayloadOrganization</key><string>Hebammen am Marienhospital Bonn</string>
  <key>PayloadType</key><string>Configuration</string>
  <key>PayloadUUID</key><string><?= $uuid('profil') ?></string>
  <key>PayloadVersion</key><integer>1</integer>
</dict>
</plist>
