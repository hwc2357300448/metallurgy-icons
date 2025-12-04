import vue from 'rollup-plugin-vue'
import { nodeResolve } from '@rollup/plugin-node-resolve'
import commonjs from '@rollup/plugin-commonjs'
import json from '@rollup/plugin-json'
import terser from '@rollup/plugin-terser'

export default {
  input: 'packages/vue/index.js',
  output: [
    {
      file: 'dist/vue.cjs.js',
      format: 'cjs',
      exports: 'named'
    },
    {
      file: 'dist/vue.esm.js',
      format: 'es'
    }
  ],
  external: ['vue'],
  plugins: [
    nodeResolve(),
    commonjs(),
    json(),
    vue(),
    terser()
  ]
}
