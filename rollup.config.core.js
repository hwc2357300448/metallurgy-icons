import json from '@rollup/plugin-json'
import terser from '@rollup/plugin-terser'

export default {
  input: 'packages/core/index.js',
  output: [
    {
      file: 'dist/index.cjs.js',
      format: 'cjs',
      exports: 'named'
    },
    {
      file: 'dist/index.esm.js',
      format: 'es'
    }
  ],
  plugins: [
    json(),
    terser()
  ]
}
