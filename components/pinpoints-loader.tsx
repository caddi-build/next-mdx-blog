// Loads the Caddi Pinpoints widget conditionally per environment.

const CADDI_PROJECT = process.env.NEXT_PUBLIC_CADDI_PROJECT ?? '';
const CADDI_WORKSPACE = process.env.NEXT_PUBLIC_CADDI_WORKSPACE ?? '';

const ENV = process.env.VERCEL_ENV ?? 'development';
const PINPOINTS_FLAGS: Record<string, boolean> = {
  production: false,
  preview: true,
  staging: true,
  development: true,
};

export function PinpointsLoader() {
  if (!CADDI_PROJECT || !CADDI_WORKSPACE) return null;
  if (!PINPOINTS_FLAGS[ENV]) return null;
  return (
    <script
      src="https://caddi.build/embed/pinpoints.js"
      data-project={CADDI_PROJECT}
      data-workspace={CADDI_WORKSPACE}
      defer
    />
  );
}
