import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '2.75.0:0',
  releaseNotes: {
    en_US: `Updated Kimai to 2.75.0.

**Features**
- New HTML email layout, and security emails when your email address changes or an API token is added or deleted (sent only if SMTP is configured)
- Excel export for the project monthly report, and a faster "Projects by month, activity and user" export

**Fixes**
- Duplicating a project now copies its hidden activities
- Break durations can no longer be negative
- PDF exports keep the language of the request

**Security**
- Fixes for template sandbox escapes, avatar URL escaping, internal fields in search, and the calendar sidebar showing another team's projects and activities

Full notes: https://github.com/kimai/kimai/releases`,
    es_ES: `Kimai actualizado a 2.75.0.

**Novedades**
- Nuevo diseño HTML para los correos, y correos de seguridad cuando cambia tu dirección de correo o se crea o elimina un token de API (solo si SMTP está configurado)
- Exportación a Excel del informe mensual de proyectos, y exportación más rápida de «Proyectos por mes, actividad y usuario»

**Correcciones**
- Al duplicar un proyecto ahora se copian sus actividades ocultas
- Las pausas ya no pueden tener una duración negativa
- Las exportaciones en PDF mantienen el idioma de la solicitud

**Seguridad**
- Correcciones de escapes del sandbox de plantillas, del escapado de URLs de avatar, de la búsqueda en campos internos y de la barra lateral del calendario, que mostraba proyectos y actividades de otro equipo

Notas completas: https://github.com/kimai/kimai/releases`,
    de_DE: `Kimai auf 2.75.0 aktualisiert.

**Neuerungen**
- Neues HTML-Layout für E-Mails sowie Sicherheits-E-Mails, wenn sich Ihre E-Mail-Adresse ändert oder ein API-Token hinzugefügt oder gelöscht wird (nur bei konfiguriertem SMTP)
- Excel-Export für den monatlichen Projektbericht und schnellerer Export „Projekte nach Monat, Tätigkeit und Benutzer“

**Fehlerbehebungen**
- Beim Duplizieren eines Projekts werden nun auch ausgeblendete Tätigkeiten kopiert
- Pausen können keine negative Dauer mehr haben
- PDF-Exporte behalten die Sprache der Anfrage bei

**Sicherheit**
- Korrekturen gegen Ausbrüche aus der Template-Sandbox, beim Escapen von Avatar-URLs, bei der Suche in internen Feldern und an der Kalender-Seitenleiste, die Projekte und Tätigkeiten eines anderen Teams anzeigte

Vollständige Hinweise: https://github.com/kimai/kimai/releases`,
    pl_PL: `Zaktualizowano Kimai do 2.75.0.

**Nowości**
- Nowy układ HTML wiadomości e-mail oraz e-maile bezpieczeństwa po zmianie adresu e-mail lub dodaniu albo usunięciu tokenu API (wysyłane tylko przy skonfigurowanym SMTP)
- Eksport miesięcznego raportu projektu do Excela i szybszy eksport „Projekty według miesiąca, działania i użytkownika”

**Poprawki**
- Duplikowanie projektu kopiuje teraz także jego ukryte działania
- Czas przerwy nie może już być ujemny
- Eksporty PDF zachowują język żądania

**Bezpieczeństwo**
- Poprawki dotyczące ucieczek z piaskownicy szablonów, escapowania adresów URL awatarów, wyszukiwania w polach wewnętrznych oraz paska bocznego kalendarza, który pokazywał projekty i działania innego zespołu

Pełne informacje: https://github.com/kimai/kimai/releases`,
    fr_FR: `Kimai mis à jour vers 2.75.0.

**Nouveautés**
- Nouvelle mise en page HTML des e-mails, et e-mails de sécurité lorsque votre adresse e-mail change ou qu’un jeton d’API est ajouté ou supprimé (envoyés uniquement si SMTP est configuré)
- Export Excel du rapport mensuel de projet, et export « Projets par mois, activité et utilisateur » plus rapide

**Corrections**
- La duplication d’un projet copie désormais ses activités masquées
- La durée d’une pause ne peut plus être négative
- Les exports PDF conservent la langue de la requête

**Sécurité**
- Correctifs contre les échappements du bac à sable des modèles, pour l’échappement des URL d’avatar, la recherche dans les champs internes et la barre latérale du calendrier, qui affichait les projets et activités d’une autre équipe

Notes complètes : https://github.com/kimai/kimai/releases`,
  },
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})
