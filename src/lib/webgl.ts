let rendererProbe: Promise<boolean> | null = null

export function canRenderWebGL() {
  if (!rendererProbe) {
    rendererProbe = import('three').then(({ WebGLRenderer }) => {
      const originalError = console.error
      console.error = (...args: unknown[]) => {
        if (typeof args[0] === 'string' && args[0].includes('WebGLRenderer')) return
        originalError.apply(console, args)
      }
      try {
        const renderer = new WebGLRenderer({ canvas: document.createElement('canvas'), alpha: true, antialias: false, powerPreference: 'high-performance' })
        renderer.forceContextLoss()
        renderer.dispose()
        return true
      } finally {
        console.error = originalError
      }
    }).catch(() => false)
  }
  return rendererProbe
}
