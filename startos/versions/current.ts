import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '2.70.1:2',
  releaseNotes: {
    en_US: `Memory used by health checks no longer grows over time. Stopping Kimai no longer waits for a health check to finish.`,
    es_ES: `El consumo de memoria de las comprobaciones de estado ya no aumenta con el tiempo. Al detener Kimai, ya no hay que esperar a que termine una comprobación en curso.`,
    de_DE: `Der Speicherverbrauch der Statusprüfungen steigt mit der Laufzeit nicht mehr an. Laufende Statusprüfungen verzögern das Anhalten von Kimai nicht mehr.`,
    pl_PL: `Kontrole stanu nie zużywają już coraz więcej pamięci wraz z upływem czasu. Zatrzymanie Kimai nie wymaga czekania na zakończenie trwającej kontroli.`,
    fr_FR: `La consommation de mémoire des vérifications d'état n'augmente plus au fil du temps. L'arrêt de Kimai n'attend plus la fin d'une vérification en cours.`,
  },
  migrations: {
    up: async () => {},
    down: IMPOSSIBLE,
  },
})
