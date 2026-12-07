## [2.3.0](https://github.com/ruchernchong/quotely/compare/v2.2.0...v2.3.0) (2026-12-07)

### Features

* dispatch daily quote from a Vercel Schedule ([e5721b9](https://github.com/ruchernchong/quotely/commit/e5721b948e843cc0e30bd165ebd25ee6ed60b168))
* use the quotely-dispatch Connect connector ([b865619](https://github.com/ruchernchong/quotely/commit/b865619d2237b87d0ff327c644b8132681d79092))

## [2.2.0](https://github.com/ruchernchong/quotely/compare/v2.1.0...v2.2.0) (2026-12-06)

### Features

* backfill quotes for given dates ([8dabbc7](https://github.com/ruchernchong/quotely/commit/8dabbc7fdc7073e6d7f29337ce82d7136c619ae2))

### Continuous Integrations

* rebase quote commit before pushing ([2afc749](https://github.com/ruchernchong/quotely/commit/2afc74927b45b56ed3144b94f8e3c93c83fbc5f2))

## [2.1.0](https://github.com/ruchernchong/quotely/compare/v2.0.0...v2.1.0) (2026-12-06)

### Features

* generate quotes with vercel workflows ([676f69f](https://github.com/ruchernchong/quotely/commit/676f69fc1cf3e9da370d1f881b3be132933cf183))
* pin workflow runs to sin1 ([fca9de1](https://github.com/ruchernchong/quotely/commit/fca9de132ba68e77d971daacebd827d4995b9aa7))

### Documentation

* drop quote commits from the changelog ([5b2fe02](https://github.com/ruchernchong/quotely/commit/5b2fe021160e771fab8eb2b52b412ce39c9fb3eb))

### Code Refactoring

* use default workflow options ([4b161bf](https://github.com/ruchernchong/quotely/commit/4b161bf0f0ff5a2dfed85b41ca7ad4b93e217734))

### Tests

* add workflow integration tests ([e61b58e](https://github.com/ruchernchong/quotely/commit/e61b58e72d0f0f51a5212357f1d75d12915ab4bc))
* cover polling errors and the workflow body ([aac46ef](https://github.com/ruchernchong/quotely/commit/aac46efcbe678df90e52bacb4e4ecbee6f3d575d))

### Continuous Integrations

* hide chores from release notes ([ecd13d4](https://github.com/ruchernchong/quotely/commit/ecd13d418945936e8969b0a3f178a37935ba1126))
* skip Vercel deployments for release commits ([39d5e31](https://github.com/ruchernchong/quotely/commit/39d5e312c956f0d4058cf23d9f014dca131e03e3))

## [2.0.0](https://github.com/ruchernchong/quotely/compare/v1.1.4...v2.0.0) (2026-12-06)

### ⚠ BREAKING CHANGES

* the ruchernchong/quotely composite action is
removed. The workflow now calls a protected Vercel Function with a
GitHub OIDC token instead of using an AI API key.

### Features

* add root endpoint with service info ([030fc18](https://github.com/ruchernchong/quotely/commit/030fc180fe6500093a68056b0e7a2f01ce83dc0e))
* drop composite action for keyless CI ([6ccf895](https://github.com/ruchernchong/quotely/commit/6ccf8951dece26a988282df912afe9392df9a688))
* extract fetchQuote into quote-client ([d15f22a](https://github.com/ruchernchong/quotely/commit/d15f22a6430fb99876833d8c368af1c1a9a3dfbb))
* fall back to Nemotron when Haiku fails ([72d50c6](https://github.com/ruchernchong/quotely/commit/72d50c6ec53c1ff4578a469b09bb15d198210e17))
* generate quotes via Vercel AI Gateway ([a958f99](https://github.com/ruchernchong/quotely/commit/a958f99cb042e2cfd51b5f360ff15421e6ff3953))
* serve quote endpoint with h3 ([31afe32](https://github.com/ruchernchong/quotely/commit/31afe32b37389bbbec951f16176aaed5fad4a7b2))
* use Claude Haiku 5.5 ([d3308e3](https://github.com/ruchernchong/quotely/commit/d3308e3c43ee84311ade79710146cfb9a2c5da7a))
* use free-tier models with fallbacks ([cb9e26a](https://github.com/ruchernchong/quotely/commit/cb9e26afc6748a581eb5b03dc0d0ab2a0cd9da47))

### Bug Fixes

* add .js extensions for Vercel ESM ([9a7ace3](https://github.com/ruchernchong/quotely/commit/9a7ace3347120604f95611693603f081abd438ad))
* bump the release version with pnpm ([81895d2](https://github.com/ruchernchong/quotely/commit/81895d22d7f4ca9c23fd427adcd1a4cf6291d423))
* name the quote fields in the prompt ([466ff1d](https://github.com/ruchernchong/quotely/commit/466ff1d6afe209dac264318101fdb27b1fe0b620))

### Documentation

* add architecture and sequence diagrams ([b8c00cb](https://github.com/ruchernchong/quotely/commit/b8c00cb6ac4a1599787540bc961b72ce2dd867a8))
* describe keyless Vercel and Actions setup ([29c57ec](https://github.com/ruchernchong/quotely/commit/29c57eca50fb9dbc6f8aa84646a3cc5f73fb02c0))
* describe the free-tier model fallbacks ([0f9a1fe](https://github.com/ruchernchong/quotely/commit/0f9a1fed61ebc13d059d1a7ad7521ee7f1e5626f))
* describe the h3 app on Vercel ([d27370b](https://github.com/ruchernchong/quotely/commit/d27370b7ee3a5c90240b713c234b85190e8adcb9))
* describe the Nemotron fallback ([11e40fc](https://github.com/ruchernchong/quotely/commit/11e40fc84c83d0129ce32f14310d41e41512dfe6))
* migrate CLAUDE.md to AGENTS.md ([f217005](https://github.com/ruchernchong/quotely/commit/f217005424fe91d062614e96cea878ea7519bbac))
* refresh README badges ([17f0e54](https://github.com/ruchernchong/quotely/commit/17f0e54047b89cc42ef1c3dfebdd4a4060cd177c))

### Styles

* formatting ([6ec52d8](https://github.com/ruchernchong/quotely/commit/6ec52d8a3b3546d8bbd3472a7c5d064fc187c111))

### Code Refactoring

* drop .js from relative imports ([dd80acf](https://github.com/ruchernchong/quotely/commit/dd80acfc207cc5ec8a06cd6b0120278171845081))
* drop the model fallbacks ([276abc2](https://github.com/ruchernchong/quotely/commit/276abc26f09c1da6ffdb9eb89a6df9843afff7fb))
* select the model with gateway() ([25746ef](https://github.com/ruchernchong/quotely/commit/25746ef37798faed616642584e87beed49f92ce8))

### Tests

* cover quote client, generator and variety ([feb46dc](https://github.com/ruchernchong/quotely/commit/feb46dcfdd002a6e9663ea3bd1c0597a53c32ab9))

### Builds

* add test:coverage script ([c7aa415](https://github.com/ruchernchong/quotely/commit/c7aa415e8dfe1904faf0c5b80c248f4e4fd31e5f))
* bump pnpm to 12.26.0 ([ebfd63a](https://github.com/ruchernchong/quotely/commit/ebfd63abec54b209484bd75316f9f5b2f645400e))
* bump vitest to v5 ([9097dbd](https://github.com/ruchernchong/quotely/commit/9097dbd070c7a00571bb9ce85cdadd7d324bf395))
* pin pnpm and node via devEngines ([75272a8](https://github.com/ruchernchong/quotely/commit/75272a8a4bdc9c83cc40d79e28acd04d38ba450d))

### Continuous Integrations

* drop require-lockfile from composite action ([e2e861d](https://github.com/ruchernchong/quotely/commit/e2e861d90d10170f385b28c8d92fe3ace8f25905))
* migrate release workflow to pnpm/setup ([bec9eef](https://github.com/ruchernchong/quotely/commit/bec9eeffa2f5695ec276d3300a4681de8b95c4d1))
* pin Node 26 in composite action ([54f0d0f](https://github.com/ruchernchong/quotely/commit/54f0d0f991613591ab27f9c8f8b9bb2b9e0a50d6))
* remove pnpm version from action-setup ([22c7850](https://github.com/ruchernchong/quotely/commit/22c785002eec1fe30f0ef36f4e31f0148c98de0a))
* require a lockfile in the release workflow ([611b0a2](https://github.com/ruchernchong/quotely/commit/611b0a2bd67c0728588b359837c974318940c058))
* run release only after CI passes ([5af4f08](https://github.com/ruchernchong/quotely/commit/5af4f08531f5027aaa2285a3fe0628a424a5a980))
* run tests in a separate workflow ([fc10772](https://github.com/ruchernchong/quotely/commit/fc107721880979f8a9423acdb49e65b41b2e9e20))
* upload test results to Codecov ([7bf8a89](https://github.com/ruchernchong/quotely/commit/7bf8a89ff3669f0ab4c9ca9157c446901632d3a4))
* upload test results via codecov-action ([6d519cf](https://github.com/ruchernchong/quotely/commit/6d519cfff7b5e073b9b861936e141ff8c74d3e83))
* use pnpm/setup in composite action ([c84573f](https://github.com/ruchernchong/quotely/commit/c84573fff71429f76002f8e23db1198aa5ce607c))

### Chores

* **deps:** bump postcss in the npm_and_yarn group across 1 directory ([2b4e421](https://github.com/ruchernchong/quotely/commit/2b4e421072294827009c70f16673494cbc3a69bb))
* explicitly set all commit types and disallow scopes in commitlint ([a25678b](https://github.com/ruchernchong/quotely/commit/a25678b8d68ddb511416eb75bbc3a0f2a689341d))
* migrate from Bun to pnpm/Node.js and reduce tech debt ([#2](https://github.com/ruchernchong/quotely/issues/2)) ([12d825f](https://github.com/ruchernchong/quotely/commit/12d825fdb35a8e47c70ed7da82ed54bb29b6f762))
* redact gitleaks output in pre-commit ([c67622c](https://github.com/ruchernchong/quotely/commit/c67622ce975242a8feccdb9722adbaae10161572))

## [1.1.4](https://github.com/ruchernchong/quotely/compare/v1.1.3...v1.1.4) (2026-05-18)


### Bug Fixes

* **security:** prevent script injection in action.yml git config steps ([77fb218](https://github.com/ruchernchong/quotely/commit/77fb218b9367ed1b21ee10728f1919c10c14a417))

## [1.1.3](https://github.com/ruchernchong/quotely/compare/v1.1.2...v1.1.3) (2026-02-22)


### Bug Fixes

* **ci:** move release workflow write permissions to job level ([00d06bf](https://github.com/ruchernchong/quotely/commit/00d06bfc6e27aae400183937e77d6f000fc0d15a))

## [1.1.2](https://github.com/ruchernchong/quotely/compare/v1.1.1...v1.1.2) (2026-02-22)


### Bug Fixes

* **ci:** disable husky hooks in release workflow ([743d552](https://github.com/ruchernchong/quotely/commit/743d5520f19cb6c2117db7c254880ba0307cfed7))
* disable husky hook for CI auto-commit ([8601fde](https://github.com/ruchernchong/quotely/commit/8601fde1209819757ee058988c9f5e6b4077b9da))

## [1.1.1](https://github.com/ruchernchong/quotely/compare/v1.1.0...v1.1.1) (2025-10-07)


### Bug Fixes

* resolve TypeScript strict type errors ([be33174](https://github.com/ruchernchong/quotely/commit/be33174bfb36b105717ec03c03d94ddc45662d12))
* use length.name instead of description ([ec1bda7](https://github.com/ruchernchong/quotely/commit/ec1bda7b56c4e45294ba01711fb0bc8290195b44))

# [1.1.0](https://github.com/ruchernchong/quotely/compare/v1.0.1...v1.1.0) (2025-10-07)


### Features

* convert to GitHub composite action ([f4ed475](https://github.com/ruchernchong/quotely/commit/f4ed475ee1de2af13d286718b4c5ee4325216277))

## [1.0.1](https://github.com/ruchernchong/quotely/compare/v1.0.0...v1.0.1) (2025-10-06)


### Bug Fixes

* replace use of Math.random() with crypto ([6d21cd5](https://github.com/ruchernchong/quotely/commit/6d21cd5584eaacf57ef0b7f00ea6bc04b955f01d))

# 1.0.0 (2025-10-06)


### Bug Fixes

* add API key env to workflow ([7999683](https://github.com/ruchernchong/quotely/commit/7999683a58c4247ede07eef5dc1c46bf85aff8e3))
* delete all markdown files for date on replace ([9ea0a45](https://github.com/ruchernchong/quotely/commit/9ea0a456c64ed9d4543eff3a3c7fcaf86bedca6d))


### Features

* add AI quote generator with modular structure ([8eb4026](https://github.com/ruchernchong/quotely/commit/8eb4026395161ac2ff61b558f369cfec5075b10e))
* add LangFuse observability integration ([f12330f](https://github.com/ruchernchong/quotely/commit/f12330f4483ccb070f1174a38c600ef81a7d0a5f))
* add quote variety system ([fc5309b](https://github.com/ruchernchong/quotely/commit/fc5309b7ef8927f754dbfadfc127cb009e0dd673))
* replace quotes on same day ([09d6380](https://github.com/ruchernchong/quotely/commit/09d6380362e490aec0be7440708bcc3d864e48aa))
