import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '2.74.0:0',
  releaseNotes: {
    en_US: `Updated Kimai to 2.74.0 and MySQL to 8.4.13.

**Action required**
- Legacy API passwords no longer work. Scripts and apps that authenticate with one must switch to an API token, created from your user profile.

**Features**
- Search invoice history by invoice number, and unpaid invoices are highlighted in listings
- Work-contract statistics can be loaded for many users at once
- Hidden customers can be pre-selected through filters
- The financial year setting is removed, fixing broken yearly reports

**Fixes**
- Fixed timezone issues in some countries
- Fixed decimal duration rounding and made invoice rounding consistent
- Password reset links now expire after 30 minutes

**Security**
- Several fixes to API permission checks, SAML login handling and user profile management

Full notes: https://github.com/kimai/kimai/releases`,
    es_ES: `Kimai actualizado a 2.74.0 y MySQL a 8.4.13.

**Acción necesaria**
- Las contraseñas de API heredadas ya no funcionan. Los scripts y aplicaciones que se autentiquen con una deben usar un token de API, que se crea desde tu perfil de usuario.

**Novedades**
- Búsqueda en el historial de facturas por número de factura, y las facturas impagadas se resaltan en los listados
- Las estadísticas de contratos de trabajo pueden cargarse para muchos usuarios a la vez
- Los clientes ocultos pueden preseleccionarse mediante filtros
- Se elimina el ajuste de año fiscal, lo que corrige los informes anuales defectuosos

**Correcciones**
- Corregidos problemas de zona horaria en algunos países
- Corregido el redondeo de duraciones decimales y unificado el redondeo de facturas
- Los enlaces para restablecer la contraseña caducan ahora a los 30 minutos

**Seguridad**
- Varias correcciones en las comprobaciones de permisos de la API, el inicio de sesión SAML y la gestión de perfiles de usuario

Notas completas: https://github.com/kimai/kimai/releases`,
    de_DE: `Kimai auf 2.74.0 und MySQL auf 8.4.13 aktualisiert.

**Handlungsbedarf**
- Alte API-Passwörter funktionieren nicht mehr. Skripte und Apps, die sich damit anmelden, müssen auf ein API-Token umgestellt werden, das Sie in Ihrem Benutzerprofil erstellen.

**Neuerungen**
- Rechnungshistorie nach Rechnungsnummer durchsuchen; unbezahlte Rechnungen werden in Listen hervorgehoben
- Arbeitsvertragsstatistiken lassen sich für viele Benutzer gleichzeitig laden
- Ausgeblendete Kunden können über Filter vorausgewählt werden
- Die Einstellung für das Geschäftsjahr entfällt, wodurch fehlerhafte Jahresberichte behoben sind

**Fehlerbehebungen**
- Zeitzonenprobleme in einigen Ländern behoben
- Rundung dezimaler Dauern korrigiert und Rechnungsrundung vereinheitlicht
- Links zum Zurücksetzen des Passworts laufen jetzt nach 30 Minuten ab

**Sicherheit**
- Mehrere Korrekturen an API-Berechtigungsprüfungen, der SAML-Anmeldung und der Verwaltung von Benutzerprofilen

Vollständige Hinweise: https://github.com/kimai/kimai/releases`,
    pl_PL: `Zaktualizowano Kimai do 2.74.0 i MySQL do 8.4.13.

**Wymagane działanie**
- Starsze hasła API przestały działać. Skrypty i aplikacje, które się nimi uwierzytelniają, muszą przejść na token API, tworzony w profilu użytkownika.

**Nowości**
- Wyszukiwanie w historii faktur po numerze faktury; niezapłacone faktury są wyróżniane na listach
- Statystyki umów o pracę można wczytać dla wielu użytkowników naraz
- Ukrytych klientów można wstępnie wybrać za pomocą filtrów
- Usunięto ustawienie roku obrachunkowego, co naprawia błędne raporty roczne

**Poprawki**
- Naprawiono problemy ze strefami czasowymi w niektórych krajach
- Poprawiono zaokrąglanie czasu w formacie dziesiętnym i ujednolicono zaokrąglanie na fakturach
- Linki do resetowania hasła wygasają teraz po 30 minutach

**Bezpieczeństwo**
- Kilka poprawek w sprawdzaniu uprawnień API, logowaniu SAML i zarządzaniu profilami użytkowników

Pełne informacje: https://github.com/kimai/kimai/releases`,
    fr_FR: `Kimai mis à jour vers 2.74.0 et MySQL vers 8.4.13.

**Action requise**
- Les anciens mots de passe d’API ne fonctionnent plus. Les scripts et applications qui s’authentifient avec l’un d’eux doivent passer à un jeton d’API, créé depuis votre profil utilisateur.

**Nouveautés**
- Recherche dans l’historique des factures par numéro de facture ; les factures impayées sont mises en évidence dans les listes
- Les statistiques de contrats de travail peuvent être chargées pour plusieurs utilisateurs à la fois
- Les clients masqués peuvent être présélectionnés via les filtres
- Le réglage d’exercice fiscal est supprimé, ce qui corrige les rapports annuels erronés

**Corrections**
- Correction de problèmes de fuseau horaire dans certains pays
- Correction de l’arrondi des durées décimales et arrondi des factures harmonisé
- Les liens de réinitialisation du mot de passe expirent désormais après 30 minutes

**Sécurité**
- Plusieurs correctifs dans les contrôles de permissions de l’API, la connexion SAML et la gestion des profils utilisateur

Notes complètes : https://github.com/kimai/kimai/releases`,
  },
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})
