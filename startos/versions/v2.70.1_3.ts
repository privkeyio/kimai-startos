import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'
import { readdir } from 'node:fs/promises'
import { readDbPassword } from '../fileModels/store.json'
import { sdk } from '../sdk'
import {
  DB_NAME,
  DB_USER,
  MYSQL_X_PLUGIN_OFF,
  mysqlSubcontainer,
} from '../utils'

const mysqlSocketClient = [
  'mysql',
  '--protocol=socket',
  '--socket=/var/run/mysqld/mysqld.sock',
  `--user=${DB_USER}`,
]

export const v_2_70_1_3 = VersionInfo.of({
  version: '2.70.1:3',
  releaseNotes: {
    en_US:
      'If the first start is interrupted before MySQL creates the Kimai database directory, restarting Kimai now retries database setup. The unused MySQL X Protocol listener is disabled. Updating repairs database login for affected older backups.',
    es_ES:
      'Si el primer inicio se interrumpe antes de que MySQL cree el directorio de la base de datos de Kimai, el siguiente inicio reintenta la configuración de la base de datos. Se ha desactivado el puerto X Protocol de MySQL que no se utilizaba. La actualización restablece el acceso a la base de datos para las copias de seguridad antiguas afectadas.',
    de_DE:
      'Wird der erste Start unterbrochen, bevor MySQL das Kimai-Datenbankverzeichnis anlegt, wiederholt Kimai die Datenbankeinrichtung beim nächsten Start. Der ungenutzte X-Protocol-Port von MySQL ist jetzt deaktiviert. Das Update stellt den Datenbankzugriff für betroffene ältere Sicherungen wieder her.',
    pl_PL:
      'Jeśli pierwsze uruchomienie zostanie przerwane, zanim MySQL utworzy katalog bazy danych Kimai, przy następnym uruchomieniu konfiguracja bazy danych zostanie ponowiona. Nieużywany port X Protocol MySQL jest teraz wyłączony. Aktualizacja przywraca dostęp do bazy danych w przypadku starszych kopii zapasowych dotkniętych tym problemem.',
    fr_FR:
      'Si le premier démarrage est interrompu avant que MySQL crée le répertoire de la base de données de Kimai, la configuration de la base de données est relancée au démarrage suivant. Le port X Protocol inutilisé de MySQL est désactivé. La mise à jour rétablit l’accès à la base de données pour les anciennes sauvegardes concernées.',
  },
  migrations: {
    // Backups restored by packages using SDK <5.0.0 may lack the TCP account.
    up: async ({ effects }) => {
      const entries = await readdir(sdk.volumes.mysql.path, {
        withFileTypes: true,
      })
      const schemas = entries
        .filter((entry) => entry.isDirectory())
        .map(({ name }) => name)
      if (!schemas.includes('mysql') || !schemas.includes(DB_NAME)) return

      const dbPassword = await readDbPassword()

      const mysqlSub = mysqlSubcontainer(effects, 'mysql-account-repair')
      const env = { MYSQL_PWD: dbPassword }

      await sdk.Daemons.of(effects)
        .addDaemon('mysql', {
          subcontainer: mysqlSub,
          exec: {
            command: sdk.useEntrypoint([
              '--skip-networking',
              MYSQL_X_PLUGIN_OFF,
            ]),
          },
          ready: {
            display: null,
            fn: async (abort) => {
              const { exitCode } = await mysqlSub.exec(
                [...mysqlSocketClient, '--execute=SELECT 1'],
                { env, abort },
              )
              return { result: exitCode === 0 ? 'success' : 'starting' }
            },
          },
          requires: [],
        })
        .addOneshot('repair-root-account', {
          subcontainer: mysqlSub,
          exec: {
            fn: async (sub, abort) => {
              await sub.execFail(mysqlSocketClient, {
                env,
                abort,
                input: [
                  `CREATE USER IF NOT EXISTS '${DB_USER}'@'%' IDENTIFIED BY '${dbPassword}';`,
                  `GRANT ALL PRIVILEGES ON *.* TO '${DB_USER}'@'%' WITH GRANT OPTION;`,
                ].join('\n'),
              })
              return null
            },
          },
          requires: ['mysql'],
        })
        .runUntilSuccess(600_000)
    },
    down: IMPOSSIBLE,
  },
})
