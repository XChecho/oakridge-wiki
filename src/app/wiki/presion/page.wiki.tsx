import type { Metadata } from 'next';
import { PressureSim } from '@/components/PressureSim';
import { lore } from '@/lib/content';
import { GANG_KEYS } from '@/lib/faction';
import { PRESSURE } from '@/lib/pressure';

export const metadata: Metadata = { title: 'Presión por banda' };

export default function PresionPage() {
  const gangs = GANG_KEYS.map((k) => ({ k, n: lore.factionMeta[k].n }));
  return (
    <>
      <h1 className="mb-1 text-3xl font-bold">Presión por banda</h1>
      <p className="text-muted mb-4 max-w-3xl">
        El juego es continuo: cada banda tiene una presión de 0 a 100 que sube si la ignoras y baja
        si la atiendes. Si te centras en una, las demás se fortalecen. Prueba cómo reacciona el
        equilibrio de la ciudad.
      </p>
      <p className="border-line bg-surface-2 mb-8 max-w-3xl border-2 p-3 text-sm">
        Simulador ilustrativo. Los umbrales (25/50/75) son canon de diseño; los cambios numéricos
        (deriva +{PRESSURE.weeklyDrift}/semana, arresto {PRESSURE.arrest}, operativo{' '}
        {PRESSURE.bossOperation}, vacío de poder +{PRESSURE.vacuumOnDismantle}) son una propuesta a
        balancear en pruebas. Fuente: «Presión y Rotación de Bandas».
      </p>
      <PressureSim gangs={gangs} />
    </>
  );
}
