import React, { Suspense, lazy, useEffect, useState } from 'react';
import ErrorBoundary from './ErrorBoundary';
import CustomCursor from './CustomCursor';
import ParticleField from './ParticleField';
import SentientFAB from './SentientFAB';

// Three.js is large and purely decorative, so it loads after the page
const EyeOfAgamotto = lazy(() => import('./EyeOfAgamotto'));

const hasWebGL = () => {
  try {
    const canvas = document.createElement('canvas');
    const gl = canvas.getContext('webgl2');
    gl?.getExtension('WEBGL_lose_context')?.loseContext();
    return Boolean(gl);
  } catch {
    return false;
  }
};

// Everything decorative lives here. None of it can take the page down.
export default function Effects() {
  const [ready, setReady] = useState(false);
  const [webGL, setWebGL] = useState(false);

  useEffect(() => {
    setReady(true);
    // Starting 3D is heavy, so it waits for the intro to finish
    const introPlaying = document.documentElement.classList.contains('intro');
    const timer = setTimeout(() => setWebGL(hasWebGL()), introPlaying ? 1500 : 0);
    return () => clearTimeout(timer);
  }, []);

  if (!ready) return null;

  return (
    <>
      <ErrorBoundary name="Custom cursor"><CustomCursor /></ErrorBoundary>
      <ErrorBoundary name="Particles"><ParticleField /></ErrorBoundary>
      <ErrorBoundary name="Floating button"><SentientFAB /></ErrorBoundary>
      {webGL && (
        <ErrorBoundary name="3D eye">
          <Suspense fallback={null}><EyeOfAgamotto /></Suspense>
        </ErrorBoundary>
      )}
    </>
  );
}
