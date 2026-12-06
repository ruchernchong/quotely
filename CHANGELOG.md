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
* update quote [skip ci] ([a2cf038](https://github.com/ruchernchong/quotely/commit/a2cf038b6e06c07275983f214deb15488444b774))
* update quote [skip ci] ([637cfa3](https://github.com/ruchernchong/quotely/commit/637cfa3b5e8d7f902adabdcd97617ebc531daeb8))
* update quote [skip ci] ([9719632](https://github.com/ruchernchong/quotely/commit/971963239303dcebf70941a27e6c616e01ef60a8))
* update quote [skip ci] ([b898984](https://github.com/ruchernchong/quotely/commit/b898984db7c175ecc56d249cd358a5dba2b17df1))
* update quote [skip ci] ([3c259ea](https://github.com/ruchernchong/quotely/commit/3c259eaa6a5b4ed28d4ccafa9b5e413281eeec5d))
* update quote [skip ci] ([22a2636](https://github.com/ruchernchong/quotely/commit/22a2636f9c49f6dabe6b89e2441a66974b447655))
* update quote [skip ci] ([93d73ec](https://github.com/ruchernchong/quotely/commit/93d73ec7e9cc44173cb95e921ef02c7b001412cf))
* update quote [skip ci] ([6e70c5d](https://github.com/ruchernchong/quotely/commit/6e70c5d0356167960ddc0f55ac1bdcc054129aee))
* update quote [skip ci] ([db61e3d](https://github.com/ruchernchong/quotely/commit/db61e3d57607753bb7c01279c46edfac51607401))
* update quote [skip ci] ([51ead68](https://github.com/ruchernchong/quotely/commit/51ead68886f5e0d1dd8f34af9bed624217c7d19d))
* update quote [skip ci] ([921d0ae](https://github.com/ruchernchong/quotely/commit/921d0aebc4bf8f2d1706f5b507b5cfd9aa8a7ea3))
* update quote [skip ci] ([f3cf907](https://github.com/ruchernchong/quotely/commit/f3cf90781e707af9491710c0bfaab1e3c7d5e964))
* update quote [skip ci] ([53863be](https://github.com/ruchernchong/quotely/commit/53863bea145825ba3b77c0dda79e669509db0b86))
* update quote [skip ci] ([4c88767](https://github.com/ruchernchong/quotely/commit/4c88767edcc3c2ade6cfab8d57cdf9614ffde241))
* update quote [skip ci] ([90a0e41](https://github.com/ruchernchong/quotely/commit/90a0e4142a3546f5f6ee7781b17851d910561b6d))
* update quote [skip ci] ([7f187f7](https://github.com/ruchernchong/quotely/commit/7f187f710526fbee1a1ca41388f61d7e46c8bfe3))
* update quote [skip ci] ([cc5076f](https://github.com/ruchernchong/quotely/commit/cc5076f24bb54a16c5a2063eb3c27ea8c065dc28))
* update quote [skip ci] ([05b8d34](https://github.com/ruchernchong/quotely/commit/05b8d3469780daeab12df3612ff234f5b6ebe3a4))
* update quote [skip ci] ([3a23be8](https://github.com/ruchernchong/quotely/commit/3a23be876ba7f709bdc893372d19fdee5f61480a))
* update quote [skip ci] ([98afb4f](https://github.com/ruchernchong/quotely/commit/98afb4fe1d91a9e7854d0021653ce05b8b0e2f0e))
* update quote [skip ci] ([0d10f97](https://github.com/ruchernchong/quotely/commit/0d10f97b0914667286e333e422f69aa4a964888d))
* update quote [skip ci] ([58852e5](https://github.com/ruchernchong/quotely/commit/58852e5db467bd742787ff1ace68912d783f2038))
* update quote [skip ci] ([0705cfc](https://github.com/ruchernchong/quotely/commit/0705cfc6218d745484d96ea03620e13b28637e7f))
* update quote [skip ci] ([b63b06c](https://github.com/ruchernchong/quotely/commit/b63b06c40ff33382d085d25134bf86d3d35e5028))
* update quote [skip ci] ([d30e15c](https://github.com/ruchernchong/quotely/commit/d30e15c05183ddd1f971ea3e9513e65736e40493))
* update quote [skip ci] ([70446bc](https://github.com/ruchernchong/quotely/commit/70446bc8a3c9d49f64ff06781249c94278dc7e6f))
* update quote [skip ci] ([8100f97](https://github.com/ruchernchong/quotely/commit/8100f971b2dd8ef5d7ff8b3ab00816fbcffc8f9c))
* update quote [skip ci] ([3a33c02](https://github.com/ruchernchong/quotely/commit/3a33c02e9db600fa251488468255ccbdebbba30b))
* update quote [skip ci] ([d4ef077](https://github.com/ruchernchong/quotely/commit/d4ef0771695024b0d67796cad93b186d21af9061))
* update quote [skip ci] ([8199230](https://github.com/ruchernchong/quotely/commit/81992308b12150b28c70ceda3b4157b6b971aee7))
* update quote [skip ci] ([a817d1b](https://github.com/ruchernchong/quotely/commit/a817d1b45853cb27d2c1af09157173e4211a1a93))
* update quote [skip ci] ([73d4a50](https://github.com/ruchernchong/quotely/commit/73d4a50814cb5e8ca00af84da36d14fef1613ff0))
* update quote [skip ci] ([ade9e2f](https://github.com/ruchernchong/quotely/commit/ade9e2fb5e4c1f29e2e699c09406d344160d8b21))
* update quote [skip ci] ([c9e58d6](https://github.com/ruchernchong/quotely/commit/c9e58d6d95ff62ed8b08093bb4bf10678bb653a7))
* update quote [skip ci] ([eacfc3f](https://github.com/ruchernchong/quotely/commit/eacfc3f85e76589ce882e5104105008f699a6d5f))
* update quote [skip ci] ([d1026df](https://github.com/ruchernchong/quotely/commit/d1026dfaf267f00130a46a5b8b5413d3e5393e1b))
* update quote [skip ci] ([2890b63](https://github.com/ruchernchong/quotely/commit/2890b63391921257180a6161228347a70a2fb858))
* update quote [skip ci] ([d7c7f0c](https://github.com/ruchernchong/quotely/commit/d7c7f0c200b2bcebd7628a0b1c131c63996ae8a6))
* update quote [skip ci] ([891a9ee](https://github.com/ruchernchong/quotely/commit/891a9eee5bcb36de9c320871a9a434eda379ba87))
* update quote [skip ci] ([8b5086e](https://github.com/ruchernchong/quotely/commit/8b5086eac432fc3627f11307a5dc539a9065a96c))
* update quote [skip ci] ([42b4128](https://github.com/ruchernchong/quotely/commit/42b41283d54fa4db8866cda5d2120dde310e582d))
* update quote [skip ci] ([1ea32d7](https://github.com/ruchernchong/quotely/commit/1ea32d78a4f534b333f98e7cc1eb7385ef92bcca))
* update quote [skip ci] ([eba49b4](https://github.com/ruchernchong/quotely/commit/eba49b42f4edef940a2f7da60ccfb707c4339b38))
* update quote [skip ci] ([f160c3e](https://github.com/ruchernchong/quotely/commit/f160c3e2d9f64b97c8ed246c43bb150353a7a56a))
* update quote [skip ci] ([9902d23](https://github.com/ruchernchong/quotely/commit/9902d2392d0456e00f29848e58f1a1ea5a1cc180))
* update quote [skip ci] ([1d71ef1](https://github.com/ruchernchong/quotely/commit/1d71ef1451ef8f47e489d1738dbf1f9a7035c539))
* update quote [skip ci] ([5480242](https://github.com/ruchernchong/quotely/commit/54802429681e9acdb7291bba6919c770904b49c6))
* update quote [skip ci] ([ee781ff](https://github.com/ruchernchong/quotely/commit/ee781ffe461d4e3265b6079ecd4f5fac4bb84328))
* update quote [skip ci] ([d95e920](https://github.com/ruchernchong/quotely/commit/d95e9205eb6c66f18c7e7148009ad6c5e0b48b3a))
* update quote [skip ci] ([f34f568](https://github.com/ruchernchong/quotely/commit/f34f568b1f529ab1dcace0726091f150650cce7f))
* update quote [skip ci] ([3c6757a](https://github.com/ruchernchong/quotely/commit/3c6757ab70285cf88297816a5443ee555e30cc7d))
* update quote [skip ci] ([c54edda](https://github.com/ruchernchong/quotely/commit/c54edda8c9770a408f370caa8abb3d970f8a065a))
* update quote [skip ci] ([fd07294](https://github.com/ruchernchong/quotely/commit/fd072944c639818737aaab770d05277d3482fb41))
* update quote [skip ci] ([9a44d26](https://github.com/ruchernchong/quotely/commit/9a44d26e5714193898c42f14217688bb68332ad6))
* update quote [skip ci] ([2a3b4d3](https://github.com/ruchernchong/quotely/commit/2a3b4d326cbd285e650c459a1300ab329d0a2621))
* update quote [skip ci] ([b5c9103](https://github.com/ruchernchong/quotely/commit/b5c91030c778994ea637b3e08faa2d8340ca9b79))
* update quote [skip ci] ([ca9ecbd](https://github.com/ruchernchong/quotely/commit/ca9ecbd0d65c9851cc5b9e7eafdf7a5d240e2976))
* update quote [skip ci] ([4f28f65](https://github.com/ruchernchong/quotely/commit/4f28f657f2d4940d6e11329eab394b8b5c7a5392))
* update quote [skip ci] ([9d25c64](https://github.com/ruchernchong/quotely/commit/9d25c64e1a40f3b7d1bb29c42ce279f8d20e2a98))
* update quote [skip ci] ([bb9c10b](https://github.com/ruchernchong/quotely/commit/bb9c10b8591e7110dfb051d34c7902bf788f174e))
* update quote [skip ci] ([51b7494](https://github.com/ruchernchong/quotely/commit/51b749410d2714f00ada319929873b88b50ae5e1))
* update quote [skip ci] ([bfb09f9](https://github.com/ruchernchong/quotely/commit/bfb09f99d08732a6a0658d0c2d7cac8de5893f75))
* update quote [skip ci] ([3f22ee5](https://github.com/ruchernchong/quotely/commit/3f22ee50f1026f5eac01123ddc65abe979d27e9d))
* update quote [skip ci] ([a0e193d](https://github.com/ruchernchong/quotely/commit/a0e193d2ba5740af6bbb7593a08c875ad63d9db6))
* update quote [skip ci] ([e7fca46](https://github.com/ruchernchong/quotely/commit/e7fca465909d732793f652efe1f9af5ef1035954))
* update quote [skip ci] ([ec557cd](https://github.com/ruchernchong/quotely/commit/ec557cdd3a9a38f5d54dd43be0a921e277cb9bbe))
* update quote [skip ci] ([4c38a6c](https://github.com/ruchernchong/quotely/commit/4c38a6c1cb481a6498f864f5bc51720c9f9b4490))
* update quote [skip ci] ([e6b39bc](https://github.com/ruchernchong/quotely/commit/e6b39bc8851d1607df13e851647cbd1bc9dd071a))
* update quote [skip ci] ([63ab96f](https://github.com/ruchernchong/quotely/commit/63ab96fd8783b8a7642626434e0b1841b78ff45c))
* update quote [skip ci] ([657f885](https://github.com/ruchernchong/quotely/commit/657f885b4a1d04cfc13c85e476d575144a3af2f2))
* update quote [skip ci] ([5cb2fa1](https://github.com/ruchernchong/quotely/commit/5cb2fa118f6e76790ef9ae94e0ef84d7f134f867))
* update quote [skip ci] ([be24c9a](https://github.com/ruchernchong/quotely/commit/be24c9afe0257b7e7eefeee873963f19ba905428))
* update quote [skip ci] ([5c83728](https://github.com/ruchernchong/quotely/commit/5c837289649016473afb8add693c54cca42fc8e7))
* update quote [skip ci] ([fbcbe49](https://github.com/ruchernchong/quotely/commit/fbcbe49271d9ad8992fbc9c539c3c42aa0d610ac))
* update quote [skip ci] ([796cb2d](https://github.com/ruchernchong/quotely/commit/796cb2dbf91dbffc2b3ca954922d382fa342afbb))
* update quote [skip ci] ([2c7a0f6](https://github.com/ruchernchong/quotely/commit/2c7a0f63794386d0e380227b2d7109dd4208c0cf))
* update quote [skip ci] ([edac566](https://github.com/ruchernchong/quotely/commit/edac56650745662f7836a17e9e34e314354dba5d))
* update quote [skip ci] ([4599c0c](https://github.com/ruchernchong/quotely/commit/4599c0cbba9cbb6bcff3b29a2eca54259232e164))
* update quote [skip ci] ([d7ecc6b](https://github.com/ruchernchong/quotely/commit/d7ecc6b10bc589e5d869288839512c778c587149))
* update quote [skip ci] ([3137fbd](https://github.com/ruchernchong/quotely/commit/3137fbdb465a0bd750d13e8f9fa16449c3d50365))
* update quote [skip ci] ([4df08c2](https://github.com/ruchernchong/quotely/commit/4df08c201cf0cf74a00b2fe54c26a1df36d5f95d))
* update quote [skip ci] ([de66934](https://github.com/ruchernchong/quotely/commit/de669344427b7fdb40004a12d9ff97fc480a5b34))
* update quote [skip ci] ([bff3c40](https://github.com/ruchernchong/quotely/commit/bff3c40fa656a35b55e87ce9cd29ed081845b6cd))
* update quote [skip ci] ([2cb1f5c](https://github.com/ruchernchong/quotely/commit/2cb1f5ccd7fb2de1d241be6489b1eaf585c8b997))
* update quote [skip ci] ([bf1a04c](https://github.com/ruchernchong/quotely/commit/bf1a04c3edff5b63b52f8bfdf83d7e435e2e6781))
* update quote [skip ci] ([e9acd3c](https://github.com/ruchernchong/quotely/commit/e9acd3cfe1f4ef14612cf470a45a08ee6c996563))
* update quote [skip ci] ([87b76c6](https://github.com/ruchernchong/quotely/commit/87b76c61567832290351f8582ee317e77297a2d5))
* update quote [skip ci] ([4e3336f](https://github.com/ruchernchong/quotely/commit/4e3336fda882cba972bff7172c5748d4bbe327fc))
* update quote [skip ci] ([9a1beed](https://github.com/ruchernchong/quotely/commit/9a1beed10a24dbfa0b9dd512eb9289255b2d8bc7))
* update quote [skip ci] ([872a037](https://github.com/ruchernchong/quotely/commit/872a0376f0fbc4f11a1ccd3d4692f2ff2c28c8d4))
* update quote [skip ci] ([0958983](https://github.com/ruchernchong/quotely/commit/09589833f54b7e9b569bb69b989dd5331b3439ae))
* update quote [skip ci] ([9ca9abd](https://github.com/ruchernchong/quotely/commit/9ca9abd678a4431608eda600ecccb55decf2f862))
* update quote [skip ci] ([c5a5045](https://github.com/ruchernchong/quotely/commit/c5a5045b15eb72436d195d3f9fb9764933948145))
* update quote [skip ci] ([aad8888](https://github.com/ruchernchong/quotely/commit/aad8888e4f7d4a4856b1839b339dac90820f20c1))
* update quote [skip ci] ([685529c](https://github.com/ruchernchong/quotely/commit/685529c88716751b1350683aaab1fd7e3bf391ff))
* update quote [skip ci] ([1ca8371](https://github.com/ruchernchong/quotely/commit/1ca837176adbe6910cc452111bdecb80c4802ba5))
* update quote [skip ci] ([4aeb411](https://github.com/ruchernchong/quotely/commit/4aeb411cc195efdd3da920659ce257a7be41afcf))
* update quote [skip ci] ([6ee6edb](https://github.com/ruchernchong/quotely/commit/6ee6edb34f3fd3a8277a1789e90db56e0da0305e))
* update quote [skip ci] ([1139563](https://github.com/ruchernchong/quotely/commit/1139563d072b724d6870fa8a3126721d8f117196))
* update quote [skip ci] ([96b1eae](https://github.com/ruchernchong/quotely/commit/96b1eae1bdba06c7cb8ca38c4cdc5fe9f4862b82))
* update quote [skip ci] ([07b4c2f](https://github.com/ruchernchong/quotely/commit/07b4c2f06393359395cd67b6b93b5de05a44e168))
* update quote [skip ci] ([e2c9285](https://github.com/ruchernchong/quotely/commit/e2c9285dfd11a217dc5c4511d36c3b9a9317dd5a))
* update quote [skip ci] ([ec0d2ca](https://github.com/ruchernchong/quotely/commit/ec0d2ca15ba764f4edaf53d682a6a95447624673))
* update quote [skip ci] ([2026e14](https://github.com/ruchernchong/quotely/commit/2026e14649e2643edbb1f206cf5dc1bd02c74953))
* update quote [skip ci] ([90e1da3](https://github.com/ruchernchong/quotely/commit/90e1da33154805a8b7bd230ce1f4e3952a29b990))
* update quote [skip ci] ([7a59b82](https://github.com/ruchernchong/quotely/commit/7a59b82a5509a3f5e03172ed6c5b1d8462a1913d))
* update quote [skip ci] ([7d121d2](https://github.com/ruchernchong/quotely/commit/7d121d2b86c1d868bd1b9c2b5993765d8eb31c8d))
* update quote [skip ci] ([24fc7eb](https://github.com/ruchernchong/quotely/commit/24fc7ebc9e6e30e50ad2b5b77ccaf5bf04f82b25))
* update quote [skip ci] ([58815df](https://github.com/ruchernchong/quotely/commit/58815df077b43eeb53d4d3777001f05a13a547bc))
* update quote [skip ci] ([103ed42](https://github.com/ruchernchong/quotely/commit/103ed42ca2e590b528aa4f88738f96ee3caffceb))
* update quote [skip ci] ([bcc8504](https://github.com/ruchernchong/quotely/commit/bcc850471a6b076d68baeddc5e813d4a2475ecf6))
* update quote [skip ci] ([5a3e037](https://github.com/ruchernchong/quotely/commit/5a3e0375b8a6449eb085be54fad06b365620da43))
* update quote [skip ci] ([a71c402](https://github.com/ruchernchong/quotely/commit/a71c4026dd86df8e7d1ee1ffa754987035bfb21a))
* update quote [skip ci] ([8cf014a](https://github.com/ruchernchong/quotely/commit/8cf014af8696702c551dd1b256ecafca0e5e352c))
* update quote [skip ci] ([68e71ff](https://github.com/ruchernchong/quotely/commit/68e71ffec7b97df59dd60921050c4225c9a0f76a))
* update quote [skip ci] ([d46411d](https://github.com/ruchernchong/quotely/commit/d46411d7798f16c43130999a486b539f8c335e64))
* update quote [skip ci] ([060582f](https://github.com/ruchernchong/quotely/commit/060582f6e188dd9042dc253c5746eabeab812a10))
* update quote [skip ci] ([c8d9b9b](https://github.com/ruchernchong/quotely/commit/c8d9b9b290d74e95bbd3097933d8c8a8c3844cf8))
* update quote [skip ci] ([c5397b9](https://github.com/ruchernchong/quotely/commit/c5397b9934adc4f64007462846e0ef77135703a2))
* update quote [skip ci] ([f0dcc2e](https://github.com/ruchernchong/quotely/commit/f0dcc2efeb5123f922bb3433ca4f9af2e260d53e))
* update quote [skip ci] ([cb41e94](https://github.com/ruchernchong/quotely/commit/cb41e94c9e3c378b6f3ac0e2461d102aaad3aae0))
* update quote [skip ci] ([82b27d0](https://github.com/ruchernchong/quotely/commit/82b27d082f3b82807666bc9886664c465fea2e6a))
* update quote [skip ci] ([ce865d1](https://github.com/ruchernchong/quotely/commit/ce865d16f0ff95398413334f646c9fe2d2b4c96a))
* update quote [skip ci] ([2ae3e54](https://github.com/ruchernchong/quotely/commit/2ae3e54631fa242d522fa74917fab65bac25c9e0))
* update quote [skip ci] ([7c03761](https://github.com/ruchernchong/quotely/commit/7c03761d2725cef815bd697357fd0c0395a29483))
* update quote [skip ci] ([5591efd](https://github.com/ruchernchong/quotely/commit/5591efd0d331961d6f2f8a1984dddf8771b8f007))
* update quote [skip ci] ([7e3b2ab](https://github.com/ruchernchong/quotely/commit/7e3b2ab6da7d483b82086b452f728e72f88706dc))
* update quote [skip ci] ([32b8570](https://github.com/ruchernchong/quotely/commit/32b85700bb35d553b47142ec39e745779f866346))
* update quote [skip ci] ([c445ef9](https://github.com/ruchernchong/quotely/commit/c445ef9c5f9cf0f5d05289e0d5bdfa2e8dc5a1aa))
* update quote [skip ci] ([a40072c](https://github.com/ruchernchong/quotely/commit/a40072cfd8bf956366e718b55ee380f39e7395b8))
* update quote [skip ci] ([3a83e61](https://github.com/ruchernchong/quotely/commit/3a83e616816762e6499b1f07426e19edd93dd449))
* update quote [skip ci] ([1597bd5](https://github.com/ruchernchong/quotely/commit/1597bd586784fda2b49cd2aa85e37ed2e7e85d93))
* update quote [skip ci] ([827f2f9](https://github.com/ruchernchong/quotely/commit/827f2f9a681b5dde5d91e031ccf71bee22b70a05))
* update quote [skip ci] ([b73684d](https://github.com/ruchernchong/quotely/commit/b73684d3d121396056cf41f54e7541b64e6a1e08))
* update quote [skip ci] ([225970b](https://github.com/ruchernchong/quotely/commit/225970b0defe72611d5da5ee79860d7e8b0dea28))
* update quote [skip ci] ([43a3776](https://github.com/ruchernchong/quotely/commit/43a37767b265852d457ab023f3a29adb0c97171c))
* update quote [skip ci] ([9d21961](https://github.com/ruchernchong/quotely/commit/9d2196186460c720eb470ec2cbcb092e19e37f10))
* update quote [skip ci] ([26706bc](https://github.com/ruchernchong/quotely/commit/26706bc2783dd5b2e6dc281bda8e2e7584cf1add))
* update quote [skip ci] ([7bb177b](https://github.com/ruchernchong/quotely/commit/7bb177bf42c74e59fc2ae34539d5ece03d65c224))
* update quote [skip ci] ([83726c8](https://github.com/ruchernchong/quotely/commit/83726c8ddc57162df083c674f74d193cc42925f0))
* update quote [skip ci] ([ca7d03c](https://github.com/ruchernchong/quotely/commit/ca7d03cabd8b95c7485dbed39107ee6fa940e7bf))
* update quote [skip ci] ([4bef251](https://github.com/ruchernchong/quotely/commit/4bef251914bd1175eeac1fca45c12b5ab25139c7))
* update quote [skip ci] ([848dcdc](https://github.com/ruchernchong/quotely/commit/848dcdc787eff768fecc0e78a9e16a63434ac7a5))
* update quote [skip ci] ([c1e90f5](https://github.com/ruchernchong/quotely/commit/c1e90f56941ab3ddf6a0ca69d9ecbc13cec5775b))
* update quote [skip ci] ([8a7ddea](https://github.com/ruchernchong/quotely/commit/8a7ddeaa24d490c05f78abac0fa3bb574a9b63cb))
* update quote [skip ci] ([150400e](https://github.com/ruchernchong/quotely/commit/150400effd0319f92004b15e4812f04507247983))
* update quote [skip ci] ([63edcfc](https://github.com/ruchernchong/quotely/commit/63edcfc0f74023361e4e6293c84932db439d79dd))
* update quote [skip ci] ([c4e5634](https://github.com/ruchernchong/quotely/commit/c4e56342fb944611bb6575a3633289f61b272124))
* update quote [skip ci] ([4f68e9f](https://github.com/ruchernchong/quotely/commit/4f68e9f97c96f20dcbfe7cbff60d8ac5ac7ee054))
* update quote [skip ci] ([73e77af](https://github.com/ruchernchong/quotely/commit/73e77afd1d2ade38ef2175fb7f6e43e117f096ca))
* update quote [skip ci] ([cae24e3](https://github.com/ruchernchong/quotely/commit/cae24e350e506a9c2f866b7ca703ce54390e22dc))
* update quote [skip ci] ([e55eb01](https://github.com/ruchernchong/quotely/commit/e55eb0116446ea674ef99fe5ce1b50d517809011))
* update quote [skip ci] ([7b0e30d](https://github.com/ruchernchong/quotely/commit/7b0e30d08f105249be694515b5a59eb3ade7cd25))
* update quote [skip ci] ([bd97749](https://github.com/ruchernchong/quotely/commit/bd97749bdf304252a569f253681cf4a4ddd9e456))
* update quote [skip ci] ([a82a8e6](https://github.com/ruchernchong/quotely/commit/a82a8e691f4b22b31a8d70d8e45da9ee74e7f31d))
* update quote [skip ci] ([204d01d](https://github.com/ruchernchong/quotely/commit/204d01ddb0764ad0c1d576c1e3f1ee4c95fd99f1))
* update quote [skip ci] ([792419f](https://github.com/ruchernchong/quotely/commit/792419f06fd04b5385598bcde0f605eeb720d73e))
* update quote [skip ci] ([883c868](https://github.com/ruchernchong/quotely/commit/883c86808f6a255bf780de82ae5d44054d5b798f))
* update quote [skip ci] ([d650234](https://github.com/ruchernchong/quotely/commit/d650234bf49a1a1cc3be4124236b41c60b6c5a51))
* update quote [skip ci] ([7518547](https://github.com/ruchernchong/quotely/commit/751854741bbf92ff1100a140a2c1b5fb97716159))
* update quote [skip ci] ([3e9239c](https://github.com/ruchernchong/quotely/commit/3e9239ca60d9efd9ca513e3c79c039ca1fefba59))
* update quote [skip ci] ([b18b615](https://github.com/ruchernchong/quotely/commit/b18b615884b0b5f4c0914132579d0016aaf19cbc))
* update quote [skip ci] ([472b7c1](https://github.com/ruchernchong/quotely/commit/472b7c15c48376ab0caef6e00e01669a3ebd0710))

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
