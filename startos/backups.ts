import { readDbPassword } from './fileModels/store.json'
import { sdk } from './sdk'
import { DB_NAME, DB_USER, MYSQL_DATADIR, MYSQL_X_PLUGIN_OFF } from './utils'

export const { createBackup, restoreInit } = sdk.setupBackups(async () =>
  sdk.Backups.withMysqlDump({
    imageId: 'mysql',
    dbVolume: 'mysql',
    datadir: MYSQL_DATADIR,
    database: DB_NAME,
    user: DB_USER,
    // Resolved after the volumes are restored, so store.json is on disk.
    password: readDbPassword,
    engine: 'mysql',
    mysqldOptions: [MYSQL_X_PLUGIN_OFF],
  })
    .addVolume('main')
    .addVolume('startos'),
)
