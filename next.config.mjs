/** @type {import('next').NextConfig} */
const config = {
  serverExternalPackages: ['pdfjs-dist', 'mammoth', '@napi-rs/canvas'],
  outputFileTracingIncludes: {
    '/api/documents': ['./node_modules/pdfjs-dist/legacy/build/pdf.worker.mjs'],
    '/api/documents/[id]/retry': ['./node_modules/pdfjs-dist/legacy/build/pdf.worker.mjs'],
  },
  devIndicators: false,
};
export default config;
