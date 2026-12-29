// commitlint.config.mjs
// Conventional Commit rules for this project
// Types: init, feat, fix, refactor, test, docs, chore, build, ci
// Jira task prefix (ST-XXX, TM-XXX, IT-XXX) is optional but recommended
// BREAKING CHANGE: use '!' after type/context or in snoff

import { defaultConfig } from '@commitlint/config-conventional';

export default {
  ...defaultConfig(),
  types: [
    'init',
    'feat',
    'fix',
    'refactor',
    'test',
    'docs',
    'chore',
    'build',
    'ci'
  ],
  header: {
    // Allow optional Jira prefix (ST-1057, TM-15, IT-535) before type
    // This is handled by a custom check in the commit-msg hook
    typeEnums: true,
    // Allow BREAKING CHANGE via '!' or trailer
    allowBreakingChanges: true,
  },
};