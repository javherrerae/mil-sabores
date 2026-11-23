// Configuración oficial de jasmine-browser-runner (sin Karma).
export default {
  srcDir: 'src',
  srcFiles: [],
  specDir: '.jasmine-build',
  specFiles: ['test.js'],
  helpers: [],
  browser: 'headlessChrome',
  env: {
    random: true,
    stopSpecOnExpectationFailure: false,
  },
}
