import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="panel p-8">
      <h1 className="text-2xl font-bold">Expediente no encontrado</h1>
      <p className="text-muted mt-2">La página no existe o el documento cambió de nombre.</p>
      <Link href="/" className="text-accent mt-4 inline-block underline">
        Volver al inicio
      </Link>
    </div>
  );
}
