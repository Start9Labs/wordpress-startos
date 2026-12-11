import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '7.1.3:1',
  releaseNotes: {
    en_US: 'Fixed a hang that could keep WordPress from starting or stopping.',
    es_ES:
      'Se corrigió un bloqueo que podía impedir el inicio o la detención de WordPress.',
    de_DE:
      'Behebt einen Fehler, durch den WordPress beim Starten oder Stoppen hängen bleiben konnte.',
    pl_PL:
      'Naprawiono błąd, który mógł powodować zawieszanie się WordPress podczas uruchamiania lub zatrzymywania.',
    fr_FR:
      'Correction d’un blocage qui pouvait empêcher le démarrage ou l’arrêt de WordPress.',
  },
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})
