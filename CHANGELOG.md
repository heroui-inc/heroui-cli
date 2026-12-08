## [3.2.1](https://github.com/heroui-inc/heroui-cli/compare/v3.2.0...v3.2.1) (2026-12-08)

### Bug Fixes

- **deps:** override cross-spawn, fast-uri and source-map-js to patched versions ([#228](https://github.com/heroui-inc/heroui-cli/issues/228)) ([2b8177a](https://github.com/heroui-inc/heroui-cli/commit/2b8177a5ec49e167ed4b119af84eee08b6b0a10a)), closes [139-#143](https://github.com/139-/issues/143) [#146](https://github.com/heroui-inc/heroui-cli/issues/146) [#148](https://github.com/heroui-inc/heroui-cli/issues/148) [#149](https://github.com/heroui-inc/heroui-cli/issues/149)
- **deps:** override flat-cache, sucrase and minimatch to drop vulnerable glob/minimatch ([#229](https://github.com/heroui-inc/heroui-cli/issues/229)) ([6b9e0b7](https://github.com/heroui-inc/heroui-cli/commit/6b9e0b7a7d5f3383e93ec74f3db2236c4ad8b901)), closes [#144](https://github.com/heroui-inc/heroui-cli/issues/144) [#147](https://github.com/heroui-inc/heroui-cli/issues/147) [#150](https://github.com/heroui-inc/heroui-cli/issues/150)
- **deps:** upgrade tar to 8.0.5 and extract with the tar 8 input API ([#227](https://github.com/heroui-inc/heroui-cli/issues/227)) ([fb7c917](https://github.com/heroui-inc/heroui-cli/commit/fb7c91701d071c9cd2cd276a8c213b78535068d9))

# [3.2.0](https://github.com/heroui-inc/heroui-cli/compare/v3.1.1...v3.2.0) (2026-10-29)

### Features

- **cli:** add design-md command for coding agents ([#226](https://github.com/heroui-inc/heroui-cli/issues/226)) ([3c39ec3](https://github.com/heroui-inc/heroui-cli/commit/3c39ec3764576f50d1b4d8f44aba10da051cf739))

## [3.1.1](https://github.com/heroui-inc/heroui-cli/compare/v3.1.0...v3.1.1) (2026-10-21)

### Bug Fixes

- **doctor:** validate installed peers and setup requirements ([#225](https://github.com/heroui-inc/heroui-cli/issues/225)) ([5164ff4](https://github.com/heroui-inc/heroui-cli/commit/5164ff4a623ddb43d8493ce7119b9ee4e0afb456))

# [3.1.0](https://github.com/heroui-inc/heroui-cli/compare/v3.0.5...v3.1.0) (2026-10-13)

### Bug Fixes

- **cli:** make scripted commands fail honestly ([#221](https://github.com/heroui-inc/heroui-cli/issues/221)) ([ab3da0d](https://github.com/heroui-inc/heroui-cli/commit/ab3da0d0a6332b5db2c6a4bb1540ec3525dc03bb))
- **doctor:** agree the issue summary with the count ([#218](https://github.com/heroui-inc/heroui-cli/issues/218)) ([5c9fdf0](https://github.com/heroui-inc/heroui-cli/commit/5c9fdf0e6dce6d294d7b6a0231c6b0e60ffbe73a))

### Features

- **cli:** add a global --json flag ([#213](https://github.com/heroui-inc/heroui-cli/issues/213)) ([e5da139](https://github.com/heroui-inc/heroui-cli/commit/e5da13961bb254fd589e87f543ce8682287ec671))
- **cli:** add doc command for component documentation ([#210](https://github.com/heroui-inc/heroui-cli/issues/210)) ([af6c38e](https://github.com/heroui-inc/heroui-cli/commit/af6c38eeefd7e06fc874c7f3b0ca05ef6c3235ad))
- **cli:** add info command for component API reference ([#209](https://github.com/heroui-inc/heroui-cli/issues/209)) ([57ef20b](https://github.com/heroui-inc/heroui-cli/commit/57ef20bf9b73eb19acd7f97f9d250936344aed3a))

## [3.0.5](https://github.com/heroui-inc/heroui-cli/compare/v3.0.4...v3.0.5) (2026-09-26)

### Bug Fixes

- **cache:** store cache in a writable per-user directory ([6f18ec0](https://github.com/heroui-inc/heroui-cli/commit/6f18ec05acb1a07b9d0379c5b7c7ab282bfefe64)), closes [#199](https://github.com/heroui-inc/heroui-cli/issues/199)
- **cli:** correct cross-platform path and filesystem handling ([#202](https://github.com/heroui-inc/heroui-cli/issues/202)) ([8fd58a0](https://github.com/heroui-inc/heroui-cli/commit/8fd58a072d6b527917aa430cd50d0b7f3bbeecd7))
- **cli:** correct version comparison, parsing and init safety ([#204](https://github.com/heroui-inc/heroui-cli/issues/204)) ([39cdaa6](https://github.com/heroui-inc/heroui-cli/commit/39cdaa60734df0b748fe3d5baed77bec5ec6e4d1))
- **cli:** surface errors and return correct exit codes ([#201](https://github.com/heroui-inc/heroui-cli/issues/201)) ([4814f76](https://github.com/heroui-inc/heroui-cli/commit/4814f76260bbf37f5ede91b593966e7c10ebcacb))
- **deps:** resolve dependabot security alerts ([#200](https://github.com/heroui-inc/heroui-cli/issues/200)) ([33ef9fa](https://github.com/heroui-inc/heroui-cli/commit/33ef9fa51439800781687ed7140809b16c4a4faf))

## [3.0.4](https://github.com/heroui-inc/heroui-cli/compare/v3.0.3...v3.0.4) (2026-07-06)

### Features

- add react-router template ([#198](https://github.com/heroui-inc/heroui-cli/issues/198)) ([a53ef30](https://github.com/heroui-inc/heroui-cli/commit/a53ef302142bccf6cf6a1ef391e4bf2864cb82d7))

## [3.0.3](https://github.com/heroui-inc/heroui-cli/compare/v3.0.2...v3.0.3) (2026-06-06)

### Bug Fixes

- **cli:** resolve agents-md silent failure on i18n docs layout ([#197](https://github.com/heroui-inc/heroui-cli/issues/197)) ([297d812](https://github.com/heroui-inc/heroui-cli/commit/297d812bf3ec710f18e4a48ea6c1ffa334bc7864))
- **init:** enable download retries and fix exit code on rename failure ([#191](https://github.com/heroui-inc/heroui-cli/issues/191)) ([9228ef7](https://github.com/heroui-inc/heroui-cli/commit/9228ef7cb111308ed407527b76771061ce9fba9e))

## [3.0.2](https://github.com/heroui-inc/heroui-cli/compare/v3.0.1...v3.0.2) (2026-05-19)

### Bug Fixes

- **cli:** handle flags logic ([#186](https://github.com/heroui-inc/heroui-cli/issues/186)) ([460a85e](https://github.com/heroui-inc/heroui-cli/commit/460a85e7e122a2bc13a0c006f23fc02506a85c2a))
- **cli:** missing files after running agents-md ([#187](https://github.com/heroui-inc/heroui-cli/issues/187)) ([69dabdf](https://github.com/heroui-inc/heroui-cli/commit/69dabdfcb184f67fd22466b24c2f7ee6985e80ea))
- **deps:** bump vite & vitest ([#188](https://github.com/heroui-inc/heroui-cli/issues/188)) ([20d936b](https://github.com/heroui-inc/heroui-cli/commit/20d936b278d31c3a812dbae998dee6bf424d82c1))

## [3.0.1](https://github.com/heroui-inc/heroui-cli/compare/v3.0.0...v3.0.1) (2026-05-10)

# [3.0.0](https://github.com/heroui-inc/heroui-cli/compare/v1.6.1...v3.0.0) (2026-03-21)

### Features

- remove v2 logic & support v3 ([#179](https://github.com/heroui-inc/heroui-cli/issues/179)) ([7c7b798](https://github.com/heroui-inc/heroui-cli/commit/7c7b798280abd0890ae43b20ae01638189e2e51d))

## [1.6.1](https://github.com/heroui-inc/heroui-cli/compare/v1.6.0...v1.6.1) (2026-02-12)

### Bug Fixes

- **agents-md:** migration doc confirmation ([#178](https://github.com/heroui-inc/heroui-cli/issues/178)) ([9ba9c61](https://github.com/heroui-inc/heroui-cli/commit/9ba9c611e3fbbb29e0a70e19ceb2cf8a8decaf55))

# [1.6.0](https://github.com/heroui-inc/heroui-cli/compare/v1.5.0...v1.6.0) (2026-02-12)

### Features

- **agents-md:** support for migration docs ([#175](https://github.com/heroui-inc/heroui-cli/issues/175)) ([8d2cfa1](https://github.com/heroui-inc/heroui-cli/commit/8d2cfa18e7c035fd9fd6c6122331e2b7896037d0))

# [1.5.0](https://github.com/heroui-inc/heroui-cli/compare/v1.3.0...v1.5.0) (2026-02-12)

### Features

- agents md ([#173](https://github.com/heroui-inc/heroui-cli/issues/173)) ([387c741](https://github.com/heroui-inc/heroui-cli/commit/387c741544c2190594f9d86418c13adc36e0923d))
- **agents-md:** add posthog analytics ([#176](https://github.com/heroui-inc/heroui-cli/issues/176)) ([3497544](https://github.com/heroui-inc/heroui-cli/commit/3497544cfcbe450879b73a5306876d58904f617b))

## [1.4.1](https://github.com/heroui-inc/heroui-cli/compare/v1.3.0...v1.4.1) (2026-02-10)

### Features

- agents md ([#173](https://github.com/heroui-inc/heroui-cli/issues/173)) ([387c741](https://github.com/heroui-inc/heroui-cli/commit/387c741544c2190594f9d86418c13adc36e0923d))

# [1.4.0](https://github.com/heroui-inc/heroui-cli/compare/v1.3.0...v1.4.0) (2026-02-10)

### Features

- agents md ([#173](https://github.com/heroui-inc/heroui-cli/issues/173)) ([387c741](https://github.com/heroui-inc/heroui-cli/commit/387c741544c2190594f9d86418c13adc36e0923d))

# [1.3.0](https://github.com/heroui-inc/heroui-cli/compare/v1.2.5...v1.3.0) (2026-01-11)

### Bug Fixes

- **cache:** handle missing data.json ([#171](https://github.com/heroui-inc/heroui-cli/issues/171)) ([4b44fa7](https://github.com/heroui-inc/heroui-cli/commit/4b44fa7bd364db9038ffe02e3f0269f3387faba7))

## [1.2.5](https://github.com/heroui-inc/heroui-cli/compare/v1.2.4...v1.2.5) (2026-01-07)

### Bug Fixes

- **helpers:** reduce of empty array with no initial value ([#170](https://github.com/heroui-inc/heroui-cli/issues/170)) ([d19cb3c](https://github.com/heroui-inc/heroui-cli/commit/d19cb3ceba76ca9c67ae55eb8d4fe012413824b7))

## [1.2.4](https://github.com/heroui-inc/heroui-cli/compare/v1.2.2...v1.2.4) (2026-01-07)

### Bug Fixes

- add action tailwindcss version always install latest verion ([#144](https://github.com/heroui-inc/heroui-cli/issues/144)) ([29936b7](https://github.com/heroui-inc/heroui-cli/commit/29936b70940dda0e8b79fd33b13cf2c844fede16))
- add cache directory check before reading cache data ([#162](https://github.com/heroui-inc/heroui-cli/issues/162)) ([7d16929](https://github.com/heroui-inc/heroui-cli/commit/7d16929c450bc2adcda2f4b674ad76beee0ac6af))
- add missing lock file entry for bun.lock ([#158](https://github.com/heroui-inc/heroui-cli/issues/158)) ([bb56da4](https://github.com/heroui-inc/heroui-cli/commit/bb56da46e3106067edc42d5b0367f97fee69b7d4))
- upgrade beta package wont upgrade @heroui/react package ([#156](https://github.com/heroui-inc/heroui-cli/issues/156)) ([ac29f7c](https://github.com/heroui-inc/heroui-cli/commit/ac29f7cd8ff50203ff3e07e7568318c1140f2145))

### Features

- add remix laravel template ([#127](https://github.com/heroui-inc/heroui-cli/issues/127)) ([2d57e3b](https://github.com/heroui-inc/heroui-cli/commit/2d57e3b801e0a62914eb91a62888b913f4a4cd42))
- init test structure ([#147](https://github.com/heroui-inc/heroui-cli/issues/147)) ([4d27f97](https://github.com/heroui-inc/heroui-cli/commit/4d27f9770d90f0e4908866e5f5f72e544e7ef139))

## [1.2.3](https://github.com/heroui-inc/heroui-cli/compare/v1.2.2...v1.2.3) (2025-04-19)

### Bug Fixes

- add action tailwindcss version always install latest verion ([#144](https://github.com/heroui-inc/heroui-cli/issues/144)) ([29936b7](https://github.com/heroui-inc/heroui-cli/commit/29936b70940dda0e8b79fd33b13cf2c844fede16))
- upgrade beta package wont upgrade @heroui/react package ([#156](https://github.com/heroui-inc/heroui-cli/issues/156)) ([ac29f7c](https://github.com/heroui-inc/heroui-cli/commit/ac29f7cd8ff50203ff3e07e7568318c1140f2145))

### Features

- add remix laravel template ([#127](https://github.com/heroui-inc/heroui-cli/issues/127)) ([2d57e3b](https://github.com/heroui-inc/heroui-cli/commit/2d57e3b801e0a62914eb91a62888b913f4a4cd42))
- init test structure ([#147](https://github.com/heroui-inc/heroui-cli/issues/147)) ([4d27f97](https://github.com/heroui-inc/heroui-cli/commit/4d27f9770d90f0e4908866e5f5f72e544e7ef139))

## [1.2.2](https://github.com/heroui-inc/heroui-cli/compare/v1.2.1...v1.2.2) (2025-03-18)

### Reverts

- Revert "chore: remove trace components.json (#153)" (#154) ([5bcab33](https://github.com/heroui-inc/heroui-cli/commit/5bcab3327904d67920f6465eeba00d3dc7e3f3b2)), closes [#153](https://github.com/heroui-inc/heroui-cli/issues/153) [#154](https://github.com/heroui-inc/heroui-cli/issues/154)

## [1.2.1](https://github.com/heroui-inc/heroui-cli/compare/v1.2.0...v1.2.1) (2025-03-18)

### Bug Fixes

- missing components json ([eab7ae0](https://github.com/heroui-inc/heroui-cli/commit/eab7ae0e00c05faf242f2e0e413577f413661cd0))

# [1.2.0](https://github.com/heroui-inc/heroui-cli/compare/v1.1.0...v1.2.0) (2025-03-18)

### Features

- add action support chat codebase ([#146](https://github.com/heroui-inc/heroui-cli/issues/146)) ([8aa774d](https://github.com/heroui-inc/heroui-cli/commit/8aa774d7832541c6155dadad228f8017b7f3d406))

# [1.1.0](https://github.com/heroui-inc/heroui-cli/compare/v1.0.0...v1.1.0) (2025-03-12)

### Bug Fixes

- upgrade all should upgrade all heroui packages ([#151](https://github.com/heroui-inc/heroui-cli/issues/151)) ([ef84d5b](https://github.com/heroui-inc/heroui-cli/commit/ef84d5b4bb2e52cc5f603cef47f5bf95a0760574))

# [1.0.0](https://github.com/heroui-inc/heroui-cli/compare/v0.6.0...v1.0.0) (2025-01-18)

# [0.6.0](https://github.com/heroui-inc/heroui-cli/compare/v0.5.4...v0.6.0) (2025-01-18)

### Bug Fixes

- autocompleteMultiselect cancel exit when prompt yes ([#139](https://github.com/heroui-inc/heroui-cli/issues/139)) ([a736537](https://github.com/heroui-inc/heroui-cli/commit/a736537e030b011e933d8a5809fbecf973bcc01a))
- codemod bin command ([45712d7](https://github.com/heroui-inc/heroui-cli/commit/45712d7f5f00c05db2a8fdb82ef2dca6281d4257))
- **codemod:** npm migrate issue ([#140](https://github.com/heroui-inc/heroui-cli/issues/140)) ([4987cc8](https://github.com/heroui-inc/heroui-cli/commit/4987cc814fceb3a14cc111b155bdb6a0ff059a41))

## [0.5.4](https://github.com/heroui-inc/heroui-cli/compare/v0.5.3...v0.5.4) (2025-01-16)

## [0.5.3](https://github.com/heroui-inc/heroui-cli/compare/v0.5.2...v0.5.3) (2025-01-16)

## [0.5.2](https://github.com/nextui-org/nextui-cli/compare/v0.5.1...v0.5.2) (2025-01-16)

### Bug Fixes

- codemod release ([#136](https://github.com/nextui-org/nextui-cli/issues/136)) ([33fa8e6](https://github.com/nextui-org/nextui-cli/commit/33fa8e6e0740deffc786e7de02a5f7873736114b))
- migrate nextui provider change to use regex ([#133](https://github.com/nextui-org/nextui-cli/issues/133)) ([af02fbe](https://github.com/nextui-org/nextui-cli/commit/af02fbe776fe5194a7fa93bcb28c73e9d775ea12))

### Features

- add deprecated info in nextui-cli ([#132](https://github.com/nextui-org/nextui-cli/issues/132)) ([0d68eb9](https://github.com/nextui-org/nextui-cli/commit/0d68eb9b401d278852155ea04bb626adefda1024))
- add format effected files ([#134](https://github.com/nextui-org/nextui-cli/issues/134)) ([a27371b](https://github.com/nextui-org/nextui-cli/commit/a27371b55b365cd9591fa87324fee0b9e1f306bf))
- add reinstall prompt and retry fetch version ([#137](https://github.com/nextui-org/nextui-cli/issues/137)) ([f36839e](https://github.com/nextui-org/nextui-cli/commit/f36839ed559b28b502b10639009f60c0622b7e4c))
- add remaining files replace prompt and dot files detected and end note ([#135](https://github.com/nextui-org/nextui-cli/issues/135)) ([d29c05a](https://github.com/nextui-org/nextui-cli/commit/d29c05a71ab781dfa88e9b64014f993516d50f28))
- **codemod:** change package version to latest ([#131](https://github.com/nextui-org/nextui-cli/issues/131)) ([b3bf4a8](https://github.com/nextui-org/nextui-cli/commit/b3bf4a896ecab6ceb8ac985b8cad9833b688cfbe))
- init heroui codemod package ([#124](https://github.com/nextui-org/nextui-cli/issues/124)) ([2ddf426](https://github.com/nextui-org/nextui-cli/commit/2ddf426948f2e8ea31b3d31e5bba0f4a327ad611))

## [0.5.1](https://github.com/nextui-org/nextui-cli/compare/v0.5.0...v0.5.1) (2024-12-23)

### Bug Fixes

- add action will upgrade to required min peerDep version ([#125](https://github.com/nextui-org/nextui-cli/issues/125)) ([9e0a96a](https://github.com/nextui-org/nextui-cli/commit/9e0a96a610a0425741eb6fd16fdf623bb240c49b))
- catch pnpm error and give user choose fix or exit ([#123](https://github.com/nextui-org/nextui-cli/issues/123)) ([a4b18b3](https://github.com/nextui-org/nextui-cli/commit/a4b18b3e017743e25187ca26888f5afcaed8596a))

# [0.5.0](https://github.com/nextui-org/nextui-cli/compare/v0.4.2...v0.5.0) (2024-12-08)

### Bug Fixes

- **upgrade:** missing packages use min required and peerDep shoud use latest version ([#121](https://github.com/nextui-org/nextui-cli/issues/121)) ([a81e24b](https://github.com/nextui-org/nextui-cli/commit/a81e24ba2fec18e5efd129895ac5f980670c2507))

### Features

- prompt to choose agent when it cant be detected and some optimizations ([#122](https://github.com/nextui-org/nextui-cli/issues/122)) ([c7efffe](https://github.com/nextui-org/nextui-cli/commit/c7efffeb07a455dd6de7e8d8f4c3ab89ab7af33c))

## [0.4.2](https://github.com/nextui-org/nextui-cli/compare/v0.4.1...v0.4.2) (2024-12-07)

### Bug Fixes

- exit the process when all components added ([#119](https://github.com/nextui-org/nextui-cli/issues/119)) ([0863d3b](https://github.com/nextui-org/nextui-cli/commit/0863d3b1e71768e53a999b1e24504d5956ab5015))
- reduce fetch components ([#117](https://github.com/nextui-org/nextui-cli/issues/117)) ([6fca076](https://github.com/nextui-org/nextui-cli/commit/6fca0765dfc42451d17ba8ad3d78a9bc9eb35317))
- upgrade peerDep version required min version ([#120](https://github.com/nextui-org/nextui-cli/issues/120)) ([d40042e](https://github.com/nextui-org/nextui-cli/commit/d40042e1813f3269b301f61de6fa505177b2eedf))

## [0.4.1](https://github.com/nextui-org/nextui-cli/compare/v0.4.0...v0.4.1) (2024-12-06)

### Bug Fixes

- compare version about beta ([#116](https://github.com/nextui-org/nextui-cli/issues/116)) ([ebfd29a](https://github.com/nextui-org/nextui-cli/commit/ebfd29a6bc0c8013166b2df7c58e3dd5fd64545d))

# [0.4.0](https://github.com/nextui-org/nextui-cli/compare/v0.3.4...v0.4.0) (2024-11-29)

### Bug Fixes

- darkMode tailwindcss config check ([#112](https://github.com/nextui-org/nextui-cli/issues/112)) ([294a886](https://github.com/nextui-org/nextui-cli/commit/294a8863d2f90fa43719bf6cd00b297eafeb7804))
- modal tailwindcss config ([#97](https://github.com/nextui-org/nextui-cli/issues/97)) ([14ac5ac](https://github.com/nextui-org/nextui-cli/commit/14ac5ac98a8d3d0895786f207f49ec54574db8c8))
- release node version ([#107](https://github.com/nextui-org/nextui-cli/issues/107)) ([a772ea3](https://github.com/nextui-org/nextui-cli/commit/a772ea3d4a0397416f080919a81b8bb5fff9d102))
- release v0.3.5 ([#108](https://github.com/nextui-org/nextui-cli/issues/108)) ([e0e2c09](https://github.com/nextui-org/nextui-cli/commit/e0e2c091c3d980089ef7d8ffd4b9cbecb27ab4a2))
- remove quote ([#111](https://github.com/nextui-org/nextui-cli/issues/111)) ([87fda63](https://github.com/nextui-org/nextui-cli/commit/87fda637b9bc1e654675b353c954d17c3eba0dbc))
- rename issue ([#98](https://github.com/nextui-org/nextui-cli/issues/98)) ([6ab7e42](https://github.com/nextui-org/nextui-cli/commit/6ab7e4205d7a674296e53254d61824b2378020f2))
- turn on the template npmrc lock file ([#113](https://github.com/nextui-org/nextui-cli/issues/113)) ([654349e](https://github.com/nextui-org/nextui-cli/commit/654349e4efa923aee852824f669323310d94e1e6))

### Features

- cli support beta components ([#109](https://github.com/nextui-org/nextui-cli/issues/109)) ([b9ce3ac](https://github.com/nextui-org/nextui-cli/commit/b9ce3ac5f5ef8be67e7425cad949d4b564548894))
- upgrade command -w option support devDep detect n output optimization ([#101](https://github.com/nextui-org/nextui-cli/issues/101)) ([5573805](https://github.com/nextui-org/nextui-cli/commit/5573805627689ac6485efb82eea467ca0d9ede53))

## [0.3.5](https://github.com/nextui-org/nextui-cli/compare/v0.3.4...v0.3.5) (2024-11-05)

### Bug Fixes

- modal tailwindcss config ([#97](https://github.com/nextui-org/nextui-cli/issues/97)) ([14ac5ac](https://github.com/nextui-org/nextui-cli/commit/14ac5ac98a8d3d0895786f207f49ec54574db8c8))
- release node version ([#107](https://github.com/nextui-org/nextui-cli/issues/107)) ([a772ea3](https://github.com/nextui-org/nextui-cli/commit/a772ea3d4a0397416f080919a81b8bb5fff9d102))
- rename issue ([#98](https://github.com/nextui-org/nextui-cli/issues/98)) ([6ab7e42](https://github.com/nextui-org/nextui-cli/commit/6ab7e4205d7a674296e53254d61824b2378020f2))

### Features

- upgrade command -w option support devDep detect n output optimization ([#101](https://github.com/nextui-org/nextui-cli/issues/101)) ([5573805](https://github.com/nextui-org/nextui-cli/commit/5573805627689ac6485efb82eea467ca0d9ede53))

## [0.3.4](https://github.com/nextui-org/nextui-cli/compare/v0.3.3...v0.3.4) (2024-07-28)

### Bug Fixes

- add debug mode and tailwindcss content mess repair ([#95](https://github.com/nextui-org/nextui-cli/issues/95)) ([57601eb](https://github.com/nextui-org/nextui-cli/commit/57601eb15ddb440403f9d5aa78847cd3cd89855e))
- fixing lint:fix script ([#93](https://github.com/nextui-org/nextui-cli/issues/93)) ([54414d5](https://github.com/nextui-org/nextui-cli/commit/54414d5bdd09906fbc0fd824842c18bbd110b7b1))

### Features

- change to use pnpm 9 ([#92](https://github.com/nextui-org/nextui-cli/issues/92)) ([d0552ac](https://github.com/nextui-org/nextui-cli/commit/d0552ac489014cd5b1ea93ed4cf983cb65d83066))

## [0.3.3](https://github.com/nextui-org/nextui-cli/compare/v0.3.2...v0.3.3) (2024-07-23)

### Bug Fixes

- doctor command match the darkMode ([#91](https://github.com/nextui-org/nextui-cli/issues/91)) ([4840cb0](https://github.com/nextui-org/nextui-cli/commit/4840cb0cd0581d6b17e37bc1220bd1ad61b16a4d))
- fixing lint:fix script ([#93](https://github.com/nextui-org/nextui-cli/issues/93)) ([54414d5](https://github.com/nextui-org/nextui-cli/commit/54414d5bdd09906fbc0fd824842c18bbd110b7b1))
- improve output readablility ([#90](https://github.com/nextui-org/nextui-cli/issues/90)) ([c7d5682](https://github.com/nextui-org/nextui-cli/commit/c7d56821c49b6bacc5b0297fc071e30c0aabe0c8))
- path error in window ([#89](https://github.com/nextui-org/nextui-cli/issues/89)) ([124aeb0](https://github.com/nextui-org/nextui-cli/commit/124aeb035f5b054f0ee82e340389e93931f5d83a))

### Features

- change to use pnpm 9 ([#92](https://github.com/nextui-org/nextui-cli/issues/92)) ([d0552ac](https://github.com/nextui-org/nextui-cli/commit/d0552ac489014cd5b1ea93ed4cf983cb65d83066))
- **upgrade:** add -w write option to upgrade command ([#82](https://github.com/nextui-org/nextui-cli/issues/82)) ([39804e0](https://github.com/nextui-org/nextui-cli/commit/39804e0a393970c04fff2c50bb1ea807f651b8a3))

## [0.3.2](https://github.com/nextui-org/nextui-cli/compare/v0.3.1...v0.3.2) (2024-06-14)

### Bug Fixes

- add command error in tailwind ([#80](https://github.com/nextui-org/nextui-cli/issues/80)) ([455d6e0](https://github.com/nextui-org/nextui-cli/commit/455d6e03ed33f2bba18cb5cd113966af0a7dc69f))
- upgrade command select option cannot select @heroui/react pkg ([#78](https://github.com/nextui-org/nextui-cli/issues/78)) ([93e5cdc](https://github.com/nextui-org/nextui-cli/commit/93e5cdc98299ec75d5720c0a6d44d08241c66dc7))

### Features

- init command add invalid options check ([#79](https://github.com/nextui-org/nextui-cli/issues/79)) ([1573e48](https://github.com/nextui-org/nextui-cli/commit/1573e481f15d8bb0660b0037c226799898285d86))
- optimize upgrade select options package name display ([#76](https://github.com/nextui-org/nextui-cli/issues/76)) ([5c3c3f7](https://github.com/nextui-org/nextui-cli/commit/5c3c3f70bb75b80157075e4817a9ea47c67fa573))
- upgrade command add setup pnpm ([#77](https://github.com/nextui-org/nextui-cli/issues/77)) ([1beb52c](https://github.com/nextui-org/nextui-cli/commit/1beb52ce1b88583649aa7ae837780d708eab31eb))

## [0.3.1](https://github.com/nextui-org/nextui-cli/compare/v0.3.0...v0.3.1) (2024-06-01)

### Bug Fixes

- eslint error ([#70](https://github.com/nextui-org/nextui-cli/issues/70)) ([5dedd5b](https://github.com/nextui-org/nextui-cli/commit/5dedd5b88d3773411a2ef5ff235540e04cedf25c))
- init vite template npmrc ([#72](https://github.com/nextui-org/nextui-cli/issues/72)) ([97ba58b](https://github.com/nextui-org/nextui-cli/commit/97ba58b1389f8149e361c105753d2fc995f9fcb0))
- upgrade peerDep error version ([#73](https://github.com/nextui-org/nextui-cli/issues/73)) ([0220ec3](https://github.com/nextui-org/nextui-cli/commit/0220ec3b6f362b466864a1c56527b9085df1626b))

# [0.3.0](https://github.com/nextui-org/nextui-cli/compare/v0.2.1...v0.3.0) (2024-05-27)

### Bug Fixes

- add initCache in updateComponents script ([#69](https://github.com/nextui-org/nextui-cli/issues/69)) ([b79e334](https://github.com/nextui-org/nextui-cli/commit/b79e3344cd66c6293e0910a344be4beb9ce711ee))

### Features

- a new version ([fb4bf77](https://github.com/nextui-org/nextui-cli/commit/fb4bf7778648fdf39e1ca497bbf7fc61d2778a77))
- all up to data do not show select and add fetch cache ([#61](https://github.com/nextui-org/nextui-cli/issues/61)) ([d4a1ecc](https://github.com/nextui-org/nextui-cli/commit/d4a1ecc608fc1203d9433053c4fe8d791613fffb)), closes [#62](https://github.com/nextui-org/nextui-cli/issues/62) [#63](https://github.com/nextui-org/nextui-cli/issues/63) [#64](https://github.com/nextui-org/nextui-cli/issues/64) [#65](https://github.com/nextui-org/nextui-cli/issues/65) [#67](https://github.com/nextui-org/nextui-cli/issues/67) [#68](https://github.com/nextui-org/nextui-cli/issues/68)

## [0.2.1](https://github.com/nextui-org/nextui-cli/compare/v0.2.0...v0.2.1) (2024-05-03)

### Features

- add upgrade version output ([#58](https://github.com/nextui-org/nextui-cli/issues/58)) ([fe30335](https://github.com/nextui-org/nextui-cli/commit/fe303359a127faa9e484c9da741332df8ab6058f))
- **init:** add package manager and use clack prompt instead ([#59](https://github.com/nextui-org/nextui-cli/issues/59)) ([2a6d593](https://github.com/nextui-org/nextui-cli/commit/2a6d593624e4b3c65b4d971a8728b5916185be0f))
- optimize warn output ([#57](https://github.com/nextui-org/nextui-cli/issues/57)) ([507bd6c](https://github.com/nextui-org/nextui-cli/commit/507bd6cdfc8ea4ebe88e72ae765a85a4834bc8d4))

# [0.2.0](https://github.com/nextui-org/nextui-cli/compare/v0.1.5...v0.2.0) (2024-04-26)

### Bug Fixes

- ci and compare vesion optimize cache ([#26](https://github.com/nextui-org/nextui-cli/issues/26)) ([ea1ef59](https://github.com/nextui-org/nextui-cli/commit/ea1ef59a71553d7aab7fcbdb6f3856aed00c9ab5))
- **doctor:** tailwind config error about content nextui plugin detech ([#33](https://github.com/nextui-org/nextui-cli/issues/33)) ([5cfe1f8](https://github.com/nextui-org/nextui-cli/commit/5cfe1f88b0fc562942d676c65120acfb984f93d8)), closes [#28](https://github.com/nextui-org/nextui-cli/issues/28) [#27](https://github.com/nextui-org/nextui-cli/issues/27)
- output component lose alignment ([#54](https://github.com/nextui-org/nextui-cli/issues/54)) ([b84f009](https://github.com/nextui-org/nextui-cli/commit/b84f009be9bee1617429ad9519baa6a1fa3c9690))
- **upgrade:** add bun commands ([#34](https://github.com/nextui-org/nextui-cli/issues/34)) ([406138c](https://github.com/nextui-org/nextui-cli/commit/406138c5ed3b002d67f51db24d2fa225e9c32671))

### Features

- add bug report & feature request template ([#24](https://github.com/nextui-org/nextui-cli/issues/24)) ([38e4c7c](https://github.com/nextui-org/nextui-cli/commit/38e4c7c37489c174291d8b9d59ad59469906f7c6))
- add eslint rule about use build-in import node module ([#48](https://github.com/nextui-org/nextui-cli/issues/48)) ([2971a49](https://github.com/nextui-org/nextui-cli/commit/2971a49a1c115715447f291caef1aadc71473537))
- add project name prompt to init-action ([#25](https://github.com/nextui-org/nextui-cli/issues/25)) ([3166252](https://github.com/nextui-org/nextui-cli/commit/3166252d8a4f81b9babbb19f9edb4ed758e569f3))
- add warn attention in add and remove command ([#38](https://github.com/nextui-org/nextui-cli/issues/38)) ([5aa7d23](https://github.com/nextui-org/nextui-cli/commit/5aa7d23951998cb296fba7a5a956be236fb8a8ae))
- **docs:** add logo, project title, and badges ([#35](https://github.com/nextui-org/nextui-cli/issues/35)) ([06ac57e](https://github.com/nextui-org/nextui-cli/commit/06ac57e6c18bade7c6dc3ce28a9b105fe66b94e1))
- init command add guide ([#36](https://github.com/nextui-org/nextui-cli/issues/36)) ([d4fd41a](https://github.com/nextui-org/nextui-cli/commit/d4fd41a426933e7e13b9501b9d64c260fe9e95e7))
- optimize getPackageManagerInfo type ([#52](https://github.com/nextui-org/nextui-cli/issues/52)) ([10a6f56](https://github.com/nextui-org/nextui-cli/commit/10a6f569e45560c743d715fa99b9e0d62fab1ddc))
- optimize output ([#41](https://github.com/nextui-org/nextui-cli/issues/41)) ([f598bdc](https://github.com/nextui-org/nextui-cli/commit/f598bdc2327b7b73d25a2926c282693e15cd5820))
- optimize removeDep type ([#53](https://github.com/nextui-org/nextui-cli/issues/53)) ([faa34d8](https://github.com/nextui-org/nextui-cli/commit/faa34d8cd28176e3e62d9f97c3cf4a4a89f272db))
- optimize runtime speed and add fetching state ([#31](https://github.com/nextui-org/nextui-cli/issues/31)) ([ce57f30](https://github.com/nextui-org/nextui-cli/commit/ce57f300ae4253777f3c9742d53e0a00c90b39fa))
- upgrade command add peerDep upgrade ([#30](https://github.com/nextui-org/nextui-cli/issues/30)) ([d5931e8](https://github.com/nextui-org/nextui-cli/commit/d5931e8eefad1cf115da541cc2a5fc912aae7d8e)), closes [#42](https://github.com/nextui-org/nextui-cli/issues/42)

## 0.1.5 (2024-04-16)

### Bug Fixes

- husky ([9f79e19](https://github.com/nextui-org/nextui-cli/commit/9f79e19c680dbde45d779df7e94819d12052f201))
- repair add and remove issues ([#20](https://github.com/nextui-org/nextui-cli/issues/20)) ([8a5e536](https://github.com/nextui-org/nextui-cli/commit/8a5e5369b77ec480008c3bf96946a3d107d88ea8))

### Features

- add auto update dep hook ([#4](https://github.com/nextui-org/nextui-cli/issues/4)) ([d58dc42](https://github.com/nextui-org/nextui-cli/commit/d58dc422a1d34b499de3967a06777f6d7158a3d5))
- add init command ([#3](https://github.com/nextui-org/nextui-cli/issues/3)) ([f78afca](https://github.com/nextui-org/nextui-cli/commit/f78afcabce80852b898ead19fb2f814ea0117643))
- add nextui env command ([#6](https://github.com/nextui-org/nextui-cli/issues/6)) ([16820f4](https://github.com/nextui-org/nextui-cli/commit/16820f408db137b41f85d31625ab7b2aa0403103))
- add nextui list command ([#5](https://github.com/nextui-org/nextui-cli/issues/5)) ([773dc07](https://github.com/nextui-org/nextui-cli/commit/773dc078eafa136cc25d8be4a360b17defc951dc))
- add update components script instead use static components ([#12](https://github.com/nextui-org/nextui-cli/issues/12)) ([2f3478c](https://github.com/nextui-org/nextui-cli/commit/2f3478ce0ca1569e97bb7eb651d90e2ac3a11038))
- add version alert ([#19](https://github.com/nextui-org/nextui-cli/issues/19)) ([dfcebfa](https://github.com/nextui-org/nextui-cli/commit/dfcebfa071badad2a2b6b33d0c0ec6b8ac1805ca))
- doctor set the checkApp false defalut ([#17](https://github.com/nextui-org/nextui-cli/issues/17)) ([1652b0c](https://github.com/nextui-org/nextui-cli/commit/1652b0c40985e0ce9152cad4919c03f4dac8c158))
- init add command ([#13](https://github.com/nextui-org/nextui-cli/issues/13)) ([a62919d](https://github.com/nextui-org/nextui-cli/commit/a62919d5de21e110090273f920d1972ed99c687a))
- init changelog ([#21](https://github.com/nextui-org/nextui-cli/issues/21)) ([a24e521](https://github.com/nextui-org/nextui-cli/commit/a24e521b7617d6c000d3646aace78e336199a66b))
- init doctor command ([#7](https://github.com/nextui-org/nextui-cli/issues/7)) ([9e04fd4](https://github.com/nextui-org/nextui-cli/commit/9e04fd4ad1030c6a55da1383d010676f3120cc47))
- init remove command ([#15](https://github.com/nextui-org/nextui-cli/issues/15)) ([6983a9b](https://github.com/nextui-org/nextui-cli/commit/6983a9b3634d5fb2346666ca922f13886dfc82c8))
- init upgrade ([#14](https://github.com/nextui-org/nextui-cli/issues/14)) ([6fefcbb](https://github.com/nextui-org/nextui-cli/commit/6fefcbb27d1312aa549da43b01957102d5c7bdfb))
- optimize cli use ([#2](https://github.com/nextui-org/nextui-cli/issues/2)) ([617ded9](https://github.com/nextui-org/nextui-cli/commit/617ded9a674b4c3e512cafdaebc260977f900bcf))
- optimize config ([#1](https://github.com/nextui-org/nextui-cli/issues/1)) ([4fad8a4](https://github.com/nextui-org/nextui-cli/commit/4fad8a4b9e19eccf91875e1671e91fe92e9d99d8))
- optimize list command log and default option ([#16](https://github.com/nextui-org/nextui-cli/issues/16)) ([148bb50](https://github.com/nextui-org/nextui-cli/commit/148bb50d3ce141361a5a68b4fbb36697c56e9c4a))
