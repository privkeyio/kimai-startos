import type { T } from '@start9labs/start-sdk'
import { MYSQL_VERSION } from './manifest'
import { sdk } from './sdk'

// Fixed by the image's Apache vhost (`.docker/000-default.conf`).
export const uiPort = 8001

export const MYSQL_DATADIR = '/var/lib/mysql'
// MySQL must not accept connections from other services.
export const MYSQL_HOST = '127.0.0.1'
export const MYSQL_PORT = 3306
// The X Plugin ignores the classic listener's bind address.
export const MYSQL_X_PLUGIN_OFF = '--mysqlx=OFF'

export function mysqlSubcontainer(effects: T.Effects, name: string) {
  return sdk.SubContainer.of(
    effects,
    { imageId: 'mysql' },
    sdk.Mounts.of().mountVolume({
      volume: sdk.volumes.mysql,
      subpath: null,
      mountpoint: MYSQL_DATADIR,
      readonly: false,
    }),
    name,
  )
}

// The image declares this as its VOLUME; invoices, exports and templates live
// here alongside the `data` and `plugins` dirs upstream's compose file mounts.
export const KIMAI_VAR_DIR = '/opt/kimai/var'
export const KIMAI_APP_DIR = '/opt/kimai'

export const DB_NAME = 'kimai'
export const DB_USER = 'root'
// Any Kimai schema entry protects the datadir from cleanup.
export const FIND_MYSQL_SCHEMA_ENTRY = `find "${MYSQL_DATADIR}" -mindepth 1 -maxdepth 1 -name "${DB_NAME}" -print -quit`

// Doctrine picks its SQL platform from this, so it is the `mysql` image's own
// version, not a second pin.
export const DB_SERVER_VERSION = MYSQL_VERSION

export const ADMIN_USERNAME = 'admin'
// Kimai validates the address but never sends to it unless SMTP is configured.
export const ADMIN_EMAIL = 'admin@kimai.local'

// Symfony ignores the OS proxy's X-Forwarded-Proto unless the sender is
// trusted, and then builds http:// URLs the browser blocks as mixed content.
export const TRUSTED_PROXIES =
  '127.0.0.1,10.0.0.0/8,172.16.0.0/12,192.168.0.0/16,169.254.0.0/16'

export const uiMultiHostId = 'ui-multi'
export const uiInterfaceId = 'ui'
