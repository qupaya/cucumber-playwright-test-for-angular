export default {
  require: ['playwright/integration/context/**/*.ts', 'playwright/integration/support/world.ts'],
  requireModule: ['ts-node/register'],
  format: ['progress'],
  paths: ['playwright/integration/features/**/*.feature']
}
