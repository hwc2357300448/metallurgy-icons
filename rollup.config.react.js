import { nodeResolve } from '@rollup/plugin-node-resolve'
import commonjs from '@rollup/plugin-commonjs'
import json from '@rollup/plugin-json'
import terser from '@rollup/plugin-terser'

export default {
  input: 'packages/react/index.js',
  output: [
    {
      file: 'dist/react.cjs.js',
      format: 'cjs',
      exports: 'named'
    },
    {
      file: 'dist/react.esm.js',
      format: 'es'
    }
  ],
  external: ['react', 'prop-types'],
  plugins: [
    nodeResolve(),
    commonjs(),
    json(),
    babel({
      babelHelpers: 'bundled',
      presets: ['@babel/preset-react'],
      extensions: ['.js', '.jsx']
    }),
    terser()
  ]
}
