let webpackConfig = require('./webpack.config');
const fs = require('fs');

// Use CHROME_BIN if set, else puppeteer's Chromium, else a system Chrome/Chromium.
if (!process.env.CHROME_BIN) {
  const candidates = [
    require('puppeteer').executablePath(),
    '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
    '/Applications/Chromium.app/Contents/MacOS/Chromium',
    '/usr/bin/google-chrome',
    '/usr/bin/chromium',
    '/usr/bin/chromium-browser',
  ];
  process.env.CHROME_BIN = candidates.find(fs.existsSync) || candidates[0];
}

module.exports = function(config) {
  config.set({
    basePath: './',
    frameworks: ['mocha', 'chai', 'webpack'],
    files: [
      './src/core/main.js',
      './test/**/*.js',
    ],
    plugings: ['karma-webpack', 'karma-mocha'],
    exclude: [],
    preprocessors: {
      './src/**/*.js': ['webpack', 'sourcemap'],
      './test/**/*.js': ['webpack', 'sourcemap'],
    },
    browsers: ['ChromeHeadlessNoSandbox'],
    customLaunchers: {
      ChromeHeadlessNoSandbox: {
        base: 'ChromeHeadless',
        flags: ['--no-sandbox'],
      },
    },
    webpack: webpackConfig,
    webpackMiddleware: {noInfo: true},
    singleRun: true,
    client: {
      captureConsole: true,
    },
  });
};
