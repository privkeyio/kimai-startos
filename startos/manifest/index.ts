import { setupManifest } from '@start9labs/start-sdk'
import { long, short } from './i18n'

// Also Doctrine's `serverVersion` (see DB_SERVER_VERSION in utils.ts), which
// picks its SQL platform from it: keep the image tag built from this.
export const MYSQL_VERSION = '8.4.13'

export const manifest = setupManifest({
  id: 'kimai',
  title: 'Kimai',
  license: 'AGPL-3.0-or-later',
  packageRepo: 'https://github.com/Start9-Community/kimai-startos',
  upstreamRepo: 'https://github.com/kimai/kimai',
  marketingUrl: 'https://www.kimai.org/',
  donationUrl: 'https://www.kimai.org/support.html',
  description: { short, long },
  volumes: ['main', 'mysql', 'startos'],
  images: {
    // The bare version tag is the Apache build; `latest`/`fpm` ship no web
    // server.
    kimai: {
      source: { dockerTag: 'kimai/kimai2:2.74.0' },
      arch: ['x86_64', 'aarch64'],
    },
    mysql: {
      source: { dockerTag: `mysql:${MYSQL_VERSION}` },
      arch: ['x86_64', 'aarch64'],
    },
  },
})
