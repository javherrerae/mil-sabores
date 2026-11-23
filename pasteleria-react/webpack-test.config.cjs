// Empaqueta las pruebas Jasmine JSX de Mil Sabores para ejecutarlas en el navegador.
// Este archivo es CommonJS (.cjs) porque el proyecto Vite usa "type": "module".
const path = require('node:path')
const fs = require('node:fs')

const testsDir = path.resolve(__dirname, 'src/tests')
if (!fs.existsSync(testsDir)) {
  throw new Error('No existe src/tests. Verifica la carpeta del proyecto React.')
}

const specFiles = fs.readdirSync(testsDir)
  .filter(name => /\.spec\.jsx?$/.test(name))
  .sort()
  .map(name => path.join(testsDir, name))

if (specFiles.length === 0) {
  throw new Error('No se encontraron pruebas .spec.jsx o .spec.js en src/tests.')
}

module.exports = {
  mode: 'development',
  entry: specFiles,
  output: {
    path: path.resolve(__dirname, '.jasmine-build'),
    filename: 'test.js',
    clean: true,
  },
  devtool: 'inline-source-map',
  resolve: {
    extensions: ['.js', '.jsx', '.json'],
    fullySpecified: false,
  },
  module: {
    rules: [
      {
        test: /\.jsx?$/,
        exclude: /node_modules/,
        use: {
          loader: 'babel-loader',
          options: {
            babelrc: false,
            configFile: false,
            presets: [
              ['@babel/preset-env', { targets: { esmodules: true } }],
              ['@babel/preset-react', { runtime: 'automatic' }],
            ],
          },
        },
      },
      // Los componentes importan CSS: en las pruebas no es necesario aplicarlo.
      { test: /\.css$/i, type: 'asset/source' },
      // Permite importar imágenes y otros recursos estáticos desde componentes.
      { test: /\.(png|jpe?g|gif|svg|webp|ico)$/i, type: 'asset/resource' },
    ],
  },
}
