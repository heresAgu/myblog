import { readFile } from 'node:fs/promises'
import { createRequire } from 'node:module'
import type { APIRoute } from 'astro'

export const prerender = true

// PDF.js resolves its scan decoder by filename. Keep the files and their notices
// from the installed version together, without exposing the rest of node_modules.
export function getStaticPaths() {
  return ['jbig2.wasm', 'jbig2_nowasm_fallback.js', 'LICENSE_JBIG2', 'LICENSE_PDFJS_JBIG2'].map(
    (file) => ({ params: { file } })
  )
}

export const GET: APIRoute = async ({ params: { file } }) => {
  const require = createRequire(import.meta.url)
  const bytes = await readFile(require.resolve(`pdfjs-dist/wasm/${file}`))
  const type = file?.endsWith('.wasm')
    ? 'application/wasm'
    : file?.endsWith('.js')
      ? 'text/javascript'
      : 'text/plain'
  return new Response(new Uint8Array(bytes), { headers: { 'Content-Type': type } })
}
