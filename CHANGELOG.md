# Changelog

## [0.7.1](https://github.com/orazchollaev/invictus-national-manager/compare/v0.7.0...v0.7.1) (2027-01-02)

### 🐛 Bug Fixes

- **analytics:** stop the endless error loop on Android ([9ffb313](https://github.com/orazchollaev/invictus-national-manager/commit/9ffb3137819c11a251efe0cb34b0abad5162de29))

## [0.7.0](https://github.com/orazchollaev/invictus-national-manager/compare/v0.6.0...v0.7.0) (2027-01-02)

### 🚀 New Features

- add the new logo and fix Uzbek and Korean names ([1ffd790](https://github.com/orazchollaev/invictus-national-manager/commit/1ffd790555909d05c84444e41a0b1b358e99489f))
- **ui:** redesign the app around the nation's kit and add a shirt editor to mods ([ad72e69](https://github.com/orazchollaev/invictus-national-manager/commit/ad72e698dc1d4af8e66356d92ea293dde60b4a8b))
- **mods:** add online mod market ([bd7897d](https://github.com/orazchollaev/invictus-national-manager/commit/bd7897d8a7bf32d732ab71212fc14235bbbc4fda))
- **settings:** show Oraz Chollaev and the bear logo in About ([e88963a](https://github.com/orazchollaev/invictus-national-manager/commit/e88963af67d2bd1310f77c8177dafd9434c018ed))

### 🔧 Maintenance

- **deps:** update dependencies ([8e0aaa4](https://github.com/orazchollaev/invictus-national-manager/commit/8e0aaa445541b664b3faa00aab5b8368e1ff41a8))

### 📚 Documentation

- update README ([8596bde](https://github.com/orazchollaev/invictus-national-manager/commit/8596bde26e8443cb869e3d41efcbf6363c31b1dc))

## [0.6.0](https://github.com/orazchollaev/invictus-national-manager/compare/v0.5.1...v0.6.0) (2026-12-29)

### 🚀 New Features

- **competitions:** match real tournament formats and dates ([e236f18](https://github.com/orazchollaev/invictus-national-manager/commit/e236f189c3072fa929f85af1a8978a96bc7212b2))
- **saves:** back up saves and refuse ones from newer versions ([28ffcc3](https://github.com/orazchollaev/invictus-national-manager/commit/28ffcc3a48778d717d774a3795324b8394efd784))

### 🔧 Maintenance

- **deps:** update shipeasy dependency ([be1c4dc](https://github.com/orazchollaev/invictus-national-manager/commit/be1c4dc3e74e033de216055331b994674b2c359a))

## [0.5.1](https://github.com/orazchollaev/invictus-national-manager/compare/v0.5.0...v0.5.1) (2026-12-26)

### ⚡ Performance

- stop freezes while saving and advancing days, smoother live match and lists ([406dc98](https://github.com/orazchollaev/invictus-national-manager/commit/406dc98d36b3aa962f19669875a37d41193d835d))

### ♻️ Refactoring

- split src into app, pages, features, data, shared and domain, move tests to the root ([facd1f5](https://github.com/orazchollaev/invictus-national-manager/commit/facd1f52cbcac6c8002c8249d41fae5429c9b17e))

### 🔧 Maintenance

- list performance changes in the changelog ([b01a895](https://github.com/orazchollaev/invictus-national-manager/commit/b01a895096e7c610fc4f9a8346a4ac8681cfaa6f))
- **android:** pin the gradle daemon to java 25 ([6b88366](https://github.com/orazchollaev/invictus-national-manager/commit/6b88366a1bc84f0098956a279207d5bfc4cc68fd))
- switch from release-it to shipeasy and check import direction with dependency-cruiser ([491f1de](https://github.com/orazchollaev/invictus-national-manager/commit/491f1de11f36bcc9cc784a0af4bb0f6c0bd8ef38))
- **android:** move the native project to capacitor 9 ([125a9cc](https://github.com/orazchollaev/invictus-national-manager/commit/125a9cceabed84802a40e9d1e4000b5a4fa71f5d))


## [0.5.0](https://github.com/orazchollaev/invictus-national-manager/compare/v0.4.0...v0.5.0) (2026-12-24)

### 🚀 New Features

* **career:** add training camp and manager legacy ([65c1bcc](https://github.com/orazchollaev/invictus-national-manager/commit/65c1bccab7b15b8c2206cea9d349e9f5255eb7c6))
* **career:** list suspended nations in a new game and let the player lift the suspension ([6aa6d3e](https://github.com/orazchollaev/invictus-national-manager/commit/6aa6d3e6101a7841beb1bcf0a52c93c3127760d2))

### 🐛 Bug Fixes

* **faces:** stop the hidden face stage pushing popups off screen in right-to-left languages ([10d8836](https://github.com/orazchollaev/invictus-national-manager/commit/10d8836cb096c8d12eed34e40d2989c2f6580517))
* **i18n:** correct dates, numbers and nation names in every language ([031d02b](https://github.com/orazchollaev/invictus-national-manager/commit/031d02bde8b86360bc4f3567f9a6d6cc52f5f86f))
* **nations:** keep flags from overlapping the text beside them ([a1e0b79](https://github.com/orazchollaev/invictus-national-manager/commit/a1e0b79d748fceaff2d6181336f3eb5b91a60680))

### ♻️ Refactoring

* **career:** simplify career, staff and coach pages ([245a304](https://github.com/orazchollaev/invictus-national-manager/commit/245a3049aa91722ccda4fe1a520b784f3f6906de))
* **clubs:** simplify club and stadium pages ([2608112](https://github.com/orazchollaev/invictus-national-manager/commit/26081120fae4305ab68e5b5f9abede933d975090))
* **competitions:** simplify tables, fixtures and rankings ([73cb2ac](https://github.com/orazchollaev/invictus-national-manager/commit/73cb2acf85cd72098edb715171e5ceebd95e7453))
* **home:** simplify the home page and popups ([97e794d](https://github.com/orazchollaev/invictus-national-manager/commit/97e794d472a2efa89f60005840eb228eb1305a41))
* **match:** simplify the live match and drop the timeline ([2063bdc](https://github.com/orazchollaev/invictus-national-manager/commit/2063bdc84fe217cea8e39d4a46bdaabcf38647cf))
* **nations:** simplify nation pages ([a129478](https://github.com/orazchollaev/invictus-national-manager/commit/a129478a74e5e0f98f27f01939090b2bf4596e3c))
* **settings:** simplify settings and inbox ([eb6d87a](https://github.com/orazchollaev/invictus-national-manager/commit/eb6d87a5222f6c3fb270b815036ea03853a1d9e4))
* **squad:** simplify squad, call-up, tactics and player pages ([a272a70](https://github.com/orazchollaev/invictus-national-manager/commit/a272a70066fab962a71353eb63aca331a29c0514))
* **ui:** simplify shared components and styles ([0eb8c02](https://github.com/orazchollaev/invictus-national-manager/commit/0eb8c0253700766a2c3baa2d9757e872296a12f6))

### 🔧 Maintenance

* bump gradle ([caf9c55](https://github.com/orazchollaev/invictus-national-manager/commit/caf9c55db4c0e67a19c094cb15a2f6ebda3e184b))
* **deps:** update dependencies ([e29f5ca](https://github.com/orazchollaev/invictus-national-manager/commit/e29f5ca8d2a462e51aa9d1a4d6a85fb628f24a21))

## [0.4.0](https://github.com/orazchollaev/invictus-national-manager/compare/v0.3.2...v0.4.0) (2026-11-23)

### 🚀 New Features

- **competitions:** define youth championships and the U-20 World Cup with a quick-sim ([79f6607](https://github.com/orazchollaev/invictus-national-manager/commit/79f660749a03541c663a2efec4af8f6f4482d413))
- **competitions:** youth tournament pages, a Youth filter and standouts among prospects ([7812b33](https://github.com/orazchollaev/invictus-national-manager/commit/7812b33a6c7ec8664896c9d76525f13f898e0074))
- **discipline:** ban players for two bookings and serve bans only in the matches they count for ([9d8e303](https://github.com/orazchollaev/invictus-national-manager/commit/9d8e303a8b77fe962c1c6ca180378c2dfa0ecb00))
- **home:** announce the new substitutions, tactics and call-up pages in what's new and the guide ([800de79](https://github.com/orazchollaev/invictus-national-manager/commit/800de79823f5a4f6b0fcaf1cc67ba8a588482316))
- **home:** show what is new since the last version on the desk until it is read ([ddc6124](https://github.com/orazchollaev/invictus-national-manager/commit/ddc612404ec3ecaf8263b79e615921d2602204ad))
- **home:** tell players about youth tournaments in what's new and the guide ([4a83e80](https://github.com/orazchollaev/invictus-national-manager/commit/4a83e8019c92df6155c45c63c53d5791920aa1e5))
- **match:** group the live tactics sheet by phase of play with a formation strip ([56275cd](https://github.com/orazchollaev/invictus-national-manager/commit/56275cdf98ad201b7b847189d08b3cb91e8ba827))
- **match:** pitch-based substitutions with staff suggestions, queued changes and position swaps ([e52e7b2](https://github.com/orazchollaev/invictus-national-manager/commit/e52e7b20292fcaeb757dee1b218802e9cce533bb))
- **menu:** lay the main menu out as an even grid with an exit button ([4ceb1b1](https://github.com/orazchollaev/invictus-national-manager/commit/4ceb1b1a7f4dee678e1c66ae0a4924e937c7169d))
- **news:** report the user's youth sides in the news and on the home desk ([d592cc0](https://github.com/orazchollaev/invictus-national-manager/commit/d592cc08a3b98e29d1789bcda4ca45bd6e7a6825))
- **squad:** call-up with search, sort and filters, line depth, changes since last squad and compare ([9d85d2f](https://github.com/orazchollaev/invictus-national-manager/commit/9d85d2f092b6eb32ef25a781bdfaef4c3d1e5565))
- **tactics:** pick a player for a slot from cards grouped by position fit with form and sharpness ([4fbef15](https://github.com/orazchollaev/invictus-national-manager/commit/4fbef15924466e7c05e0e1af4f3cf91ca9dd2634))
- **tactics:** tabbed page with formation shapes, drag-to-swap pitch and line strength ([6e9442c](https://github.com/orazchollaev/invictus-national-manager/commit/6e9442cb620e5c811981531e86a3589e6aa61a2a))
- **world:** schedule and play youth tournaments with squads picked by age ([f193695](https://github.com/orazchollaev/invictus-national-manager/commit/f193695a2a3b222b255667467ba2bcc1e7bd7f77))

### 🐛 Bug Fixes

- **ads:** hold the match-end interstitial until home is quiet ([9889f85](https://github.com/orazchollaev/invictus-national-manager/commit/9889f853fd43ef475c6a77f6e6270ca9d4640b22))
- **ads:** keep app-open ads off matches and draws, pause the live match in background ([b56d397](https://github.com/orazchollaev/invictus-national-manager/commit/b56d3972afbb0c0b21cee1def28be5dcbd2e5e28))
- **i18n:** set right-to-left direction for arabic and persian ([ea26155](https://github.com/orazchollaev/invictus-national-manager/commit/ea26155a41f9d432ba352c07f40541b2c3fee70d))
- **match:** draw the substitution pitch wider with bigger players and names ([b45863d](https://github.com/orazchollaev/invictus-national-manager/commit/b45863d6ba1b0d73cab9dbabdccf11f6743bded4))
- **match:** redraw the live timeline and team sheet as events come in ([1eafbf6](https://github.com/orazchollaev/invictus-national-manager/commit/1eafbf67d465760793ea32459b461c23bd4a61ab))
- **ranking:** stop fifa points drifting with zero-sum shootouts and a yearly rebalance ([a42b241](https://github.com/orazchollaev/invictus-national-manager/commit/a42b24171aaf56661ba0c76131c0a7fa1aed2f54))
- **saves:** close the open game before importing over its slot ([d583c14](https://github.com/orazchollaev/invictus-national-manager/commit/d583c142143eba2f0e3c28034b588cc6a0f88b02))
- **saves:** write at one go when the app is leaving instead of in timer slices ([3729276](https://github.com/orazchollaev/invictus-national-manager/commit/372927610c1aecebbc0039e21c1964d6fab3c4a6))
- **squad:** hide team tactics while out of work ([42aa671](https://github.com/orazchollaev/invictus-national-manager/commit/42aa6718a4e77f748bb5ec048a96843bfdc16155))
- **ui:** keep pitch, scores and charts left-to-right in rtl ([282f1d8](https://github.com/orazchollaev/invictus-national-manager/commit/282f1d80dd326b96cf613a058ad8c5c762dea4ee))
- **ui:** keep the call-up line filter and the sheet pitch in shape on narrow phones ([fd291b6](https://github.com/orazchollaev/invictus-national-manager/commit/fd291b64d0491cc7e62578a150f1b69fa385e782))
- **ui:** mirror layout with logical css properties in right-to-left languages ([0d26719](https://github.com/orazchollaev/invictus-national-manager/commit/0d26719c0b8c6fcbf8256ec451dfa975986a8f3b))
- **world:** play each match of a co-hosted tournament in its own host's country ([45bc7a3](https://github.com/orazchollaev/invictus-national-manager/commit/45bc7a31936c196dcbd4d1e21a99685b8f78f37c))

### ♻️ Refactoring

- **squad:** share the youth standouts between prospects and other pages ([56963cf](https://github.com/orazchollaev/invictus-national-manager/commit/56963cf7b3c15703485df09b1b3d09d9e307bf06))

### 🔧 Maintenance

- update gradle version ([7e04bf4](https://github.com/orazchollaev/invictus-national-manager/commit/7e04bf4360a152bf32d2c8d39326e38f8883f362))

## [0.3.2](https://github.com/orazchollaev/invictus-national-manager/compare/v0.3.1...v0.3.2) (2026-11-23)

### 🐛 Bug Fixes

- **android:** rebuild the screen when the webview renderer dies instead of crashing ([461f063](https://github.com/orazchollaev/invictus-national-manager/commit/461f06354fc8cc9693dc1407fcb4361efbf30234))
- **android:** request a large heap to stop java out-of-memory crashes ([559617a](https://github.com/orazchollaev/invictus-national-manager/commit/559617a8e1cc40f3dd270812c1dcd8832df6bda9))

## [0.3.1](https://github.com/orazchollaev/invictus-national-manager/compare/v0.3.0...v0.3.1) (2026-11-21)

### 🚀 New Features

- **ads:** serve AdMob interstitial, app-open and rewarded units ([3f110a7](https://github.com/orazchollaev/invictus-national-manager/commit/3f110a7e8835d7e69c7080a694e369b6cb7530c3))
- **settings:** add privacy choices button for ad consent ([d94431d](https://github.com/orazchollaev/invictus-national-manager/commit/d94431d378deb65dc11ec1a654d8b415c155b15e))

### 🔧 Maintenance

- bump gradle version ([8660b42](https://github.com/orazchollaev/invictus-national-manager/commit/8660b4284299b13cf834137b745148b8dcef0361))

## [0.3.0](https://github.com/orazchollaev/invictus-national-manager/compare/v0.2.0...v0.3.0) (2026-11-20)

### 🚀 New Features

- **ads:** network-agnostic ad layer with match, review, new game and app-open placements ([0ae0111](https://github.com/orazchollaev/invictus-national-manager/commit/0ae01116aa901df10f3c5da7c3751f1e6050b40c))
- **analytics:** log app opens, screen views and errors to firebase ([cddaf34](https://github.com/orazchollaev/invictus-national-manager/commit/cddaf34e7bcff2507fad90a79cc4e984568631e0))
- **analytics:** log career, match, staff and press events ([78f6482](https://github.com/orazchollaev/invictus-national-manager/commit/78f648278c89389b1e3c0f0e87776ae4be2f95d5))
- **analytics:** report native crashes and caught errors to firebase crashlytics ([da625e9](https://github.com/orazchollaev/invictus-national-manager/commit/da625e9c987567c1ed25877724d387009f8e0b3f))
- **audio:** sound effects and background music from CC0 sources, each with a switch in settings ([ce87037](https://github.com/orazchollaev/invictus-national-manager/commit/ce87037aed2a758797ad381a418ba7d26ab29be5))
- **audio:** sounds for opening a dropdown and picking from it ([a40c1d0](https://github.com/orazchollaev/invictus-national-manager/commit/a40c1d012d7134008f84cc75951f95fa6c6196b5))
- **competitions:** add the Pacific Games so Kiribati and Tuvalu have a tournament ([85a90d5](https://github.com/orazchollaev/invictus-national-manager/commit/85a90d5928134b625e5c970e1a6090668b8f86f7))
- **core:** ask once each winter whether to keep the snow, with a hint to the setting ([66d1659](https://github.com/orazchollaev/invictus-national-manager/commit/66d1659624ac22edd74432ed30d989a8f7026543))
- **core:** snowflakes and Christmas lights from 20 November to 9 January ([d20b099](https://github.com/orazchollaev/invictus-national-manager/commit/d20b099795101bccc48427f8ed1dc1e15bd39325))
- **core:** the how-to-play guide covers the days between matches and talking to players ([b57d701](https://github.com/orazchollaev/invictus-national-manager/commit/b57d701fd9fad48111e7d7dbd702defc68e0d7dd))
- **home:** an On your desk panel for staff posts, players to talk to and dual nationals ([f1ddd51](https://github.com/orazchollaev/invictus-national-manager/commit/f1ddd5124c147108dbdd612db114bede15232537))
- **match:** altitude, heat and long-haul travel tire the side not used to them ([78e39c3](https://github.com/orazchollaev/invictus-national-manager/commit/78e39c3448e96731fdc2865476494f74c9dca89c))
- **match:** live player ratings in the stats, ratings and substitution sheets ([dc8bbfb](https://github.com/orazchollaev/invictus-national-manager/commit/dc8bbfb975d255f44d519538de670458fa37bdcb))
- **match:** momentum bar, event timeline, live scores elsewhere and toasts in the live match ([5f49785](https://github.com/orazchollaev/invictus-national-manager/commit/5f4978572292e55e613ee708aae869c5886351b6))
- **match:** situational commentary for late goals, hat-tricks, debuts, stakes and shootouts ([9fbb6df](https://github.com/orazchollaev/invictus-national-manager/commit/9fbb6df2da77c971648ee45a0c6357ceda1874fc))
- **match:** skip to half-time or full-time and a key-moments mode ([f3d4aa0](https://github.com/orazchollaev/invictus-national-manager/commit/f3d4aa0118a6ba458b353fc92f15a3ee65b4b8d4))
- **review:** ask for a store review once the board is first pleased with a competition ([05b630d](https://github.com/orazchollaev/invictus-national-manager/commit/05b630d58d9eaccaba12e6db0eced01de2cd921d))
- **settings:** add a support dialog with donations, reachable from menu, more and settings ([d398230](https://github.com/orazchollaev/invictus-national-manager/commit/d398230f1780706e809d9c8a49c3c18b8179e968))
- **settings:** show Invictus Tournament Maker in About and suggest it now and then ([0c1a900](https://github.com/orazchollaev/invictus-national-manager/commit/0c1a90031184a5b2fb73326bfaf30d0e1f6b7903))
- **settings:** switch to turn the winter effects off, shown only in season ([6126e7c](https://github.com/orazchollaev/invictus-national-manager/commit/6126e7ce9fe53ed4d8ef44a1c0721eb105bcd3bb))
- **squad:** named shortcuts to prospects, dual nationals, staff and the under-21s ([af4d4b2](https://github.com/orazchollaev/invictus-national-manager/commit/af4d4b25f8806b9a5140dabb7db30a110d35f096))
- **tactics:** player and opposition instructions, and Plans A, B and C to switch in a match ([5316246](https://github.com/orazchollaev/invictus-national-manager/commit/5316246691a40b10a31699ab8913fb8afa0d641d))
- **world:** golden and lean generations, and academies that rise and fall over the decades ([f4d7a69](https://github.com/orazchollaev/invictus-national-manager/commit/f4d7a69ba7dba42e2a6bc5706da67e227a56b4d7))

### 🐛 Bug Fixes

- **build:** stub firebase/analytics for the analytics plugin's unused web build ([f1573fe](https://github.com/orazchollaev/invictus-national-manager/commit/f1573fe6ed60e722a2688aff860fe152a8e6d216))
- **career:** run a contract at least eighteen months and never to finals drawn without the nation ([fb068f4](https://github.com/orazchollaev/invictus-national-manager/commit/fb068f47c3fb2f7ca8808ed1fe7580228b913534))
- **career:** tie reputation to results and the board's faith, and stop every vacancy calling at once ([4cb92a9](https://github.com/orazchollaev/invictus-national-manager/commit/4cb92a9b5a00fe85e842f0e4443f628134d16231))
- **competitions:** keep a group's final table once its old matches are pruned ([4e2a350](https://github.com/orazchollaev/invictus-national-manager/commit/4e2a3507347d3da2156ac0010c3963804ccff0ca))
- **competitions:** keep each group's table as it ended so later ranking moves cannot reorder it ([f95f12f](https://github.com/orazchollaev/invictus-national-manager/commit/f95f12f70f7a3e0cdc3583068925f17870d9b18c))
- **competitions:** play the WAFU Cup in every year without an AFCON ([26b9ffc](https://github.com/orazchollaev/invictus-national-manager/commit/26b9ffca79a78c4650e424406e54a6104b63b05a))
- **competitions:** push a congested match back until neither side plays near it ([824e176](https://github.com/orazchollaev/invictus-national-manager/commit/824e176ee3aae54b62ec32ab75b10aced06f40f7))
- **friendlies:** keep a tournament's teams free for three days after its planned end ([7acc0fc](https://github.com/orazchollaev/invictus-national-manager/commit/7acc0fca886657ac66638ed46dfa3cfb36416243))
- **friendlies:** keep teams still in a tournament under way out of friendlies ([8df4c2b](https://github.com/orazchollaev/invictus-national-manager/commit/8df4c2bb1507ace15aa5cd3a33598496b63649d0))
- **heritage:** tie every nation's established internationals from the start ([704d340](https://github.com/orazchollaev/invictus-national-manager/commit/704d340e5584ea8ebb8a9ea184b512488875b761))
- **i18n:** merge screen and engine messages deeply so talk, heritage and challenge keys show ([4833bfc](https://github.com/orazchollaev/invictus-national-manager/commit/4833bfc3ece7d3715bc4b3b9962c4887f5c3aa74))
- **squad:** define the squad key before the call-up's first selection reads it ([a163584](https://github.com/orazchollaev/invictus-national-manager/commit/a163584bfb343e22f1f9fe5bff012e53908256ae))
- **world:** turn the calendar one day at a time on a multi-day advance ([6c9d12a](https://github.com/orazchollaev/invictus-national-manager/commit/6c9d12a2ddf2bc87589307ca1a8950ffd9135331))

### 🔧 Maintenance

- bump gradle version to 0.3.0 ([92d9353](https://github.com/orazchollaev/invictus-national-manager/commit/92d935313a621eaf41e62c4b7a671ddd9d7270f2))
- **deps:** add firebase analytics, qrcode and wallet packages ([9f2b0ea](https://github.com/orazchollaev/invictus-national-manager/commit/9f2b0ea32d41da68a62d81a0e030d1294491eac1))

## [0.2.0](https://github.com/orazchollaev/invictus-national-manager/compare/v0.1.1...v0.2.0) (2026-11-17)

### 🚀 New Features

- **career:** add challenge careers with a goal and a deadline ([df165e8](https://github.com/orazchollaev/invictus-national-manager/commit/df165e840586d16272d626c0b9b80ada00822879))
- **career:** set a FIFA ranking objective when no competition is at stake ([0625382](https://github.com/orazchollaev/invictus-national-manager/commit/0625382a5c3e0256bea780283f8af3bc9538c4a6))
- **career:** start a new game on the nationality of the device's language ([d89c36e](https://github.com/orazchollaev/invictus-national-manager/commit/d89c36e82f1d5daff1a9acff7d2dc7d5c47123c5))
- **core:** add a short how-to-play guide shown on the first career and from More ([e12f33e](https://github.com/orazchollaev/invictus-national-manager/commit/e12f33ec93b84591a7075802b253e63db1d987b1))
- **home:** pick how far Continue goes right above it and drop the per-day wait ([c573dc4](https://github.com/orazchollaev/invictus-national-manager/commit/c573dc44754f129c031a01769682ff27bfb1caa3))
- **nav:** solid floating icon nav with round active indicator ([3178c03](https://github.com/orazchollaev/invictus-national-manager/commit/3178c03f105bb7eef989836d18463caf2f43884d))
- **players:** dual nationals you can win over, and rivals who court yours ([7e5e45c](https://github.com/orazchollaev/invictus-national-manager/commit/7e5e45c7647430bd75d2f0aa7cbca321a6db6e29))
- **press:** hold a press conference after matches that matter ([30dbd61](https://github.com/orazchollaev/invictus-national-manager/commit/30dbd617af44eb1e3321fd74ab31a8200881ad25))
- **saves:** export a save to a file and import it into an empty slot ([6f637e3](https://github.com/orazchollaev/invictus-national-manager/commit/6f637e34b526ed5f145e24eadedcd7110831c5de))
- **squad:** talk to your players: praise, encourage, promise a place, warn, or ask them back ([6156aa5](https://github.com/orazchollaev/invictus-national-manager/commit/6156aa5aa33110d3dee4dfb2b7e449b1b2c8f5de))
- **staff:** hire backroom staff within the federation's budget ([71b21fa](https://github.com/orazchollaev/invictus-national-manager/commit/71b21fa829a92ab0556334cc10d566f715bc07ab))

### 🐛 Bug Fixes

- **android:** close overlays on back and save before exiting ([d212637](https://github.com/orazchollaev/invictus-national-manager/commit/d2126378dfea66045c77e58d3a22b097a455dec4))
- **career:** clear the old nation's call-up and eleven when changing jobs ([4f07bac](https://github.com/orazchollaev/invictus-national-manager/commit/4f07bac9b0b1f35fbd7d096a8fd79a82c05b0ecd))
- **career:** never ask a host nation to qualify for its own finals ([95280f2](https://github.com/orazchollaev/invictus-national-manager/commit/95280f29d333439cb99e3a111c9bb19bad3673e3))
- **i18n:** translate result letters, goal tags and the disclaimer, and format numbers per language ([e8e8b05](https://github.com/orazchollaev/invictus-national-manager/commit/e8e8b0515578c1bcbd35a8be4d55edc914d0b259))
- **match:** keep the result when leaving a finished match ([50c1584](https://github.com/orazchollaev/invictus-national-manager/commit/50c15848d156901ec9578f77607c591383fb73e6))
- **press:** ask after big matches only and never stop the calendar ([997841a](https://github.com/orazchollaev/invictus-national-manager/commit/997841a8a8d07c01d187991530abe7a06297bab6))
- **push:** ask for notification permission once a career is open, not at launch ([6d07239](https://github.com/orazchollaev/invictus-national-manager/commit/6d07239cfe7fc841ad4f113453ddf6634994bfca))
- **saves:** report failed saves and confirm a manual save ([cad227c](https://github.com/orazchollaev/invictus-national-manager/commit/cad227c44cc41fdf76c23fc5c2a191c8975d31d4))
- **saves:** stop resuming a save that cannot be opened and offer to delete it ([fe41c0c](https://github.com/orazchollaev/invictus-national-manager/commit/fe41c0c7c3023c3456233650b288c4fac2f33d8e))
- **squad:** keep injured players out of the call-up and never demand more than are available ([3784832](https://github.com/orazchollaev/invictus-national-manager/commit/37848328d9d1cc8badbcce3cce4b5944bfee6372))

### 🔧 Maintenance

- bump gradle version ([d08aff3](https://github.com/orazchollaev/invictus-national-manager/commit/d08aff3709777d8c797355a3f80d0015b9b03547))

### 🎨 Styles

- **header:** make the app header solid ([f2492e1](https://github.com/orazchollaev/invictus-national-manager/commit/f2492e160e68ece604b41d25cfc685a7c8884ec2))

### ✅ Tests

- **staff:** type the injury fixture ([fd7da6b](https://github.com/orazchollaev/invictus-national-manager/commit/fd7da6bb9e8fa258e5b8cf8aff479786ecee63e8))

## [0.1.1](https://github.com/orazchollaev/invictus-national-manager/compare/v0.1.0...v0.1.1) (2026-11-14)

### 🚀 New Features

- **career:** add career numbers and a federation link ([dd90bcd](https://github.com/orazchollaev/invictus-national-manager/commit/dd90bcdc07cd8321a87b2acd9552047c2d435988))
- **clubs:** club profiles, club pages and release friction for friendlies ([424c3d3](https://github.com/orazchollaev/invictus-national-manager/commit/424c3d3db6206b480ff1c77ffad4d9a7e1d380ff))
- **header:** flag opens your own nation page ([693fafc](https://github.com/orazchollaev/invictus-national-manager/commit/693fafcbc2801ee00fb08a0f6b78692ff52f318a))
- **honours:** show third place and hosts ([ba66b41](https://github.com/orazchollaev/invictus-national-manager/commit/ba66b4160951e3b3b1af4185f2da8c36f5cb7178))
- **inbox:** filter news by kind ([7d213d9](https://github.com/orazchollaev/invictus-national-manager/commit/7d213d9559239d7d7d929b9d63111fb8fc137157))
- **match:** show head-to-head before kick-off ([41cc877](https://github.com/orazchollaev/invictus-national-manager/commit/41cc87740938aa4cbc29f32a6a972c6c881518d4))
- **nation:** add fifa points chart ([693b09e](https://github.com/orazchollaev/invictus-national-manager/commit/693b09e990272aea70d02f37b1ae949f71d30be2))
- **nav:** highlight more tab on pages outside the bottom bar ([c8f6082](https://github.com/orazchollaev/invictus-national-manager/commit/c8f60820dd5951294fb6574f886c1a36020d3b50))
- **nav:** icon-only liquid glass bottom nav with draggable lens ([ec7dc82](https://github.com/orazchollaev/invictus-national-manager/commit/ec7dc82ffba5449b72177f55f70368a88a3862b8))
- play AFCON every two years (2027, 2028, 2031, 2033) ([da671ff](https://github.com/orazchollaev/invictus-national-manager/commit/da671ff1c99487ca9f4c9b94e3d4e9a3cb9ce584))
- **player:** show international career, match log and seasons ([4d70c23](https://github.com/orazchollaev/invictus-national-manager/commit/4d70c2315dc125544f5ecd379aeb9efe732733c1))
- **report:** show who assisted each goal ([19296b8](https://github.com/orazchollaev/invictus-national-manager/commit/19296b83967af3ee9bcb2dc4b342a32d4d2bfb2f))
- **u21:** add an under-21 side that plays friendlies each window ([8c7f256](https://github.com/orazchollaev/invictus-national-manager/commit/8c7f256f0eed13a3016b7b20fd87045a3a65b606))
- **u21:** add u21 page and call its players up from there ([d24e6bc](https://github.com/orazchollaev/invictus-national-manager/commit/d24e6bc32aab9a9f515f153a8e8d7995caeafe27))

### 🐛 Bug Fixes

- **career:** board talks close at first match, invitationals are not trophies ([1d2426b](https://github.com/orazchollaev/invictus-national-manager/commit/1d2426b6c263ea7cc7a5b6cb96b09426b32a4e6d))
- **match:** leaving a live match plays it out instead of losing it ([f46757a](https://github.com/orazchollaev/invictus-national-manager/commit/f46757a3b57222fe46f52f59103972b4293e29c9))
- **match:** subs follow the window rule and half-time talk hits hot heads ([42c4f32](https://github.com/orazchollaev/invictus-national-manager/commit/42c4f328d680e3b390a37980ffc264ed2f9d0a1a))
- **mods:** remove date limits from player birth date picker ([2cc95e1](https://github.com/orazchollaev/invictus-national-manager/commit/2cc95e1ca34a8ae13ebb6129be90e3c1097da963))
- show bonds inside the call-up player card ([aebcf33](https://github.com/orazchollaev/invictus-national-manager/commit/aebcf3318122f21d190b2b5c04a406f03aa55e39))
- **ui:** add missing UI components and styles ([2438f6d](https://github.com/orazchollaev/invictus-national-manager/commit/2438f6dec48fa22e10ef0d15374ec20eb2d1af8a))
- **world:** press expires at kick-off, offers stop daily, old saves drop dead editions ([6fdff57](https://github.com/orazchollaev/invictus-national-manager/commit/6fdff576260d7b61383a1ba2e80d0ad48d7e73bc))
- **world:** show a message when a save cannot be opened ([f1d75dc](https://github.com/orazchollaev/invictus-national-manager/commit/f1d75dc4e4cd47af16ea374a3dcd02b15713bf9a))

### ♻️ Refactoring

- redesign match pitch and remove simulator ([954a466](https://github.com/orazchollaev/invictus-national-manager/commit/954a46603df154e864af99a392233c12aaf22e44))
- remove player archetypes and tactical roles ([ad8e68f](https://github.com/orazchollaev/invictus-national-manager/commit/ad8e68f0d0e5a7523a02bf2587366aaf06a01f20))
- simplify main menu by removing action hints ([65210eb](https://github.com/orazchollaev/invictus-national-manager/commit/65210eb909ad806aba56b2d9f1ef0ab2cf815653))

### 🔧 Maintenance

- bump gradle version ([a3aa1f4](https://github.com/orazchollaev/invictus-national-manager/commit/a3aa1f4707f125caec3605f579c66ffcaf006a36))
- **deps:** update dependencies ([4e67d78](https://github.com/orazchollaev/invictus-national-manager/commit/4e67d78c3b46299fe44dd2bc7a96219738eb54e0))
- **i18n:** add texts for leaving a match and failed saves ([e02047a](https://github.com/orazchollaev/invictus-national-manager/commit/e02047abe5d221334b1e9d4009bfb654b6a08128))
- **i18n:** add texts for u21 and new stats screens ([afa9878](https://github.com/orazchollaev/invictus-national-manager/commit/afa987809417cecba398cc649b871f90207a6ed6))
- update app branding name ([5a654b7](https://github.com/orazchollaev/invictus-national-manager/commit/5a654b706985087a4cd0558ff756d50a2cd2e033))

### 📚 Documentation

- **changelog:** update 0.1.0 version name ([77d957b](https://github.com/orazchollaev/invictus-national-manager/commit/77d957b4eb0de81bb01567027de36ffed6284c82))
- update logo url in README.md ([bcb9559](https://github.com/orazchollaev/invictus-national-manager/commit/bcb95590fab46d067b8875e01ed2a20e5dfb80ed))
- update readme, architecture and changelog ([d04b229](https://github.com/orazchollaev/invictus-national-manager/commit/d04b229e8d14b0ffb75318040330e8cbf52d78e3))

### ✅ Tests

- speed up slow suites and drop short timeouts ([77884a3](https://github.com/orazchollaev/invictus-national-manager/commit/77884a39e774bebed7bf5dc61c2f1505f99bb56e))

## Unreleased

### 🚀 New Features

- AFCON is played every two years (2027, 2028, 2031, 2033, then every odd year)

### 🐛 Bug Fixes

- the manager's substitutions follow the three-stoppage rule, as the AI's do
- the half-time talk no longer punishes calm players, and counts the aggregate in second legs
- leaving a live match plays out the rest and keeps the result instead of throwing it away
- the board's word on an objective closes with the competition's first match, and settled objectives clear their notice
- an unanswered press conference costs what it should and ends when the tournament starts
- invitational wins no longer count as trophies or unlock "first trophy"
- an unemployed manager is stopped only by new offers, not every day
- saves from older versions drop editions the calendar no longer has and unknown competitions
- a save that cannot be opened shows a message instead of an unhandled error
- the assistant's call-up is saved

### ♻️ Refactors

- remove player archetypes and tactical roles; styles come from attributes
- redesign the match pitch and remove the simulator
- simplify the main menu by removing action hints

### ⚡ Performance

- lazy-load locales, file-based flags, webp logo

### 🔧 Maintenance

- update app branding name and README logo
- update dependencies

## [0.1.0 - The First Whistle](https://github.com/orazchollaev/invictus-national-manager/compare/v0.0.8...v0.1.0) (2026-10-30)

### 🚀 New Features

- always show home match strip and group, redesign strip ([cbedabe](https://github.com/orazchollaev/invictus-national-manager/commit/cbedabec7c22e821b3360da1a42aa49b0749f7f1))
- fixtures tab replaces inbox in bottom nav ([65b4072](https://github.com/orazchollaev/invictus-national-manager/commit/65b4072d6ca7440bb478734f9405a2247dd1e2b8))
- move inbox to more and drop its descriptions ([85c42b8](https://github.com/orazchollaev/invictus-national-manager/commit/85c42b85abb44895d8e8035771c9445e2e560a2e))
- move job offers to their own career page ([751ffcc](https://github.com/orazchollaev/invictus-national-manager/commit/751ffcc9648c43b051a4ed37d852e236ba9a813b))
- redesign career page ([2002de4](https://github.com/orazchollaev/invictus-national-manager/commit/2002de4edb346f78df74cc83da85a6adb8fc7595))
- redesign fixture rows, competitions list and squad list ([61d48c0](https://github.com/orazchollaev/invictus-national-manager/commit/61d48c032545f6bc700a4012af23fa9d187e6ba7))
- redesign next match card and standings table ([75ad194](https://github.com/orazchollaev/invictus-national-manager/commit/75ad194843e4a5af314132e492d50cff8098757a))
- share a hero and stat tiles between player and coach pages ([f399fc7](https://github.com/orazchollaev/invictus-national-manager/commit/f399fc7705a9dc898f47626f8cf926576be54326))
- show a dash for unranked teams on the match page ([853dd52](https://github.com/orazchollaev/invictus-national-manager/commit/853dd5280e8629979257b87cc3a8c55898e67b4f))

### 🐛 Bug Fixes

- header and status bar share one colour ([481a688](https://github.com/orazchollaev/invictus-national-manager/commit/481a6886772da562b0d7b5a6fe818b485d40e3a8))

### 🔧 Maintenance

- bump gradle version to 0.1.0 ([86d873a](https://github.com/orazchollaev/invictus-national-manager/commit/86d873a0b53fcf84b2e3506367acd6acd50c7778))
- update locale strings ([596833a](https://github.com/orazchollaev/invictus-national-manager/commit/596833a22f8981d7728f336c54b623551abc830e))

### 🎨 Styles

- unify section title weight, spacing and colour ([07055d9](https://github.com/orazchollaev/invictus-national-manager/commit/07055d9586f1d6fd0b22fe88ff8d8168afa313a0))

## [0.0.8](https://github.com/orazchollaev/invictus-national-manager/compare/v0.0.7...v0.0.8) (2026-10-27)

### 🚀 New Features

- add push notifications with link support ([7f71f05](https://github.com/orazchollaev/invictus-national-manager/commit/7f71f0563de838206ba247e7ee939bb31c125952))
- **career:** add achievements page and shorten career page ([904cfe9](https://github.com/orazchollaev/invictus-national-manager/commit/904cfe982c9529dd29ea366e850e20559fbff5f9))
- **competitions:** add live tournament stats tab with top scorers, assisters and team of the tournament ([8013129](https://github.com/orazchollaev/invictus-national-manager/commit/80131293731b6e7a4f0f3b3b47fc7734d2952a5a))
- **competitions:** let each stats chart expand to its full length ([b28409d](https://github.com/orazchollaev/invictus-national-manager/commit/b28409d4b39371c1b41032ba866d223304f18d6b))
- **competitions:** split tournament stats into inner tabs ([c7bf012](https://github.com/orazchollaev/invictus-national-manager/commit/c7bf012d95f451c883f49f1b9d4e10810b1583e4))
- **core:** add quiet notices that wait on the home screen ([1223dda](https://github.com/orazchollaev/invictus-national-manager/commit/1223dda6416c82e5207c058a02c9a680b29512fa))
- **data:** add real clubs for the smaller nations ([6b71a83](https://github.com/orazchollaev/invictus-national-manager/commit/6b71a83a55974683ebd9dfed7d039cd38c9ae669))
- **data:** add real players for 44 nations ([1aee022](https://github.com/orazchollaev/invictus-national-manager/commit/1aee022c20cfe2b5eada0132b05532fb58f84778))
- **i18n:** add live pitch captions, legend and name toggle strings ([c2c34cb](https://github.com/orazchollaev/invictus-national-manager/commit/c2c34cbcf0845f0a77263389c6e3fb11d02cc3d4))
- **i18n:** add strings for assistant level, overview, stats and tactics ([86bef2d](https://github.com/orazchollaev/invictus-national-manager/commit/86bef2daa02245920d7aab56a9f19419dc096311))
- **match:** show players, shots and the move on the live pitch ([fb92f03](https://github.com/orazchollaev/invictus-national-manager/commit/fb92f03dbadf26d03d16e11f484e623c60ff9b8b))
- **press:** add press conferences before tournaments and March/September windows ([9e94f22](https://github.com/orazchollaev/invictus-national-manager/commit/9e94f22d053287fe6f74ffe65432b9820db6276f))
- **settings:** add about modal ([ac76c39](https://github.com/orazchollaev/invictus-national-manager/commit/ac76c39d880809dfa118e25a309c4a809a368990))
- **settings:** add assistant level presets ([1581800](https://github.com/orazchollaev/invictus-national-manager/commit/1581800d80aa543a4333e125856110ec431e467e))
- **settings:** fold assistant options under more options ([3fe7a37](https://github.com/orazchollaev/invictus-national-manager/commit/3fe7a3739989043af36af85163e5e6d2d2f37698))

### 🐛 Bug Fixes

- **match:** pad the live tactics sheet ([8544bfa](https://github.com/orazchollaev/invictus-national-manager/commit/8544bfa8ade3f3fd631296d7cd9516c0ed92e154))
- **match:** place the ball by third and drop the move and trail lines from the pitch ([efedcbd](https://github.com/orazchollaev/invictus-national-manager/commit/efedcbd38f1ef97465f48ab4bbcbf935cfffa82c))

### ♻️ Refactoring

- **competitions:** show tournament stats as sections instead of tabs ([feda902](https://github.com/orazchollaev/invictus-national-manager/commit/feda90282dda6d2907e7e4db3ddb6bd8b3f2d645))
- **core:** drop home quick actions and show one alert at a time ([0bff887](https://github.com/orazchollaev/invictus-national-manager/commit/0bff88755270d2903773e0340ad5214feeb9df89))
- **core:** drop the invitational hint and move waiting notices lower on home ([49130a0](https://github.com/orazchollaev/invictus-national-manager/commit/49130a067999a1ae58ffffd34da7ca37118eaf9a))
- **core:** fold the match strip and group into an overview on home ([852e9fb](https://github.com/orazchollaev/invictus-national-manager/commit/852e9fb598ec3b9e41b5f417fbb423123b5b0591))
- **layout:** remove settings button from the header ([d5c12c5](https://github.com/orazchollaev/invictus-national-manager/commit/d5c12c5d0dcc625afb3b335d60eb109887587b32))
- **squad:** fold chemistry and detailed instructions on the tactics page ([b135600](https://github.com/orazchollaev/invictus-national-manager/commit/b135600d03b926cdf6e1226ad916d7f67f0f6b49))
- **squad:** use a position dropdown instead of a second tab bar ([aae092b](https://github.com/orazchollaev/invictus-national-manager/commit/aae092bfed1bb3bc229cba44a028c13f144c69e4))
- **ui:** drop android design, replace backdrop blur with color-mix, fix tabs and control height ([1ab93ee](https://github.com/orazchollaev/invictus-national-manager/commit/1ab93ee2e22a017398c3ec8c69b75a405af1bf64))

### 🔧 Maintenance

- bump gradle version ([a43d418](https://github.com/orazchollaev/invictus-national-manager/commit/a43d418b274b8db446d7026648b157c15c3092e6))
- **deps:** update minor dependencies ([65e9acc](https://github.com/orazchollaev/invictus-national-manager/commit/65e9acc9cc888fc841856a6388afde1840822f11))

### 📚 Documentation

- update real player count ([c08d05d](https://github.com/orazchollaev/invictus-national-manager/commit/c08d05dbf32fbc83ef25eac5a3fd52113a337e10))

## [0.0.7](https://github.com/orazchollaev/invictus-national-manager/compare/v0.0.6...v0.0.7) (2026-10-21)

### 🚀 New Features

- **draw:** knockout draws only for drawn stages, pots sorted by strength ([272de82](https://github.com/orazchollaev/invictus-national-manager/commit/272de821060cfd360ba8b5f84af06cd2b2352819))
- **nations:** show monthly points change in nation subtitle ([2065823](https://github.com/orazchollaev/invictus-national-manager/commit/2065823f773af800cbbb51681a92b8c3359ec62a))
- **ranking:** show monthly FIFA points gain ([281808b](https://github.com/orazchollaev/invictus-national-manager/commit/281808bc1aba1bf5d23ddb3d1afdf70e48a66f9e))

### 🐛 Bug Fixes

- **draw:** show draws for play-offs and Nations League knockouts ([243eb0f](https://github.com/orazchollaev/invictus-national-manager/commit/243eb0f152d832474ceb7f94ed571c5451f78336))
- **qualifiers:** split League 2 into groups of at most six ([7558a42](https://github.com/orazchollaev/invictus-national-manager/commit/7558a4244c5be8fb18b95041f2c0e4eb9f4003f7))
- **saves:** show a mod nation in the save list and main menu ([c015697](https://github.com/orazchollaev/invictus-national-manager/commit/c0156973a9350499e8aaa0b61793d471025b30bd))

### ♻️ Refactoring

- **more:** group menu into cards, mark exit without saving as danger ([ae90138](https://github.com/orazchollaev/invictus-national-manager/commit/ae9013859f498d1f0d4d64c72b65787a693f5e31))

## [0.0.6](https://github.com/orazchollaev/invictus-national-manager/compare/v0.0.5...v0.0.6) (2026-10-10)

### 🚀 New Features

- **editor:** in-game save editor for players, nations and clubs ([62c7e67](https://github.com/orazchollaev/invictus-national-manager/commit/62c7e67546c7c802d932b9721d2eb44fb9fd2ce8))
- **i18n:** add Hindi, Vietnamese, Korean, Polish ([0bb8620](https://github.com/orazchollaev/invictus-national-manager/commit/0bb86206ee4fb3d7ac80aeab03055949668fc2f1))
- **i18n:** add Japanese, German, French, Italian, Arabic ([e79dd3d](https://github.com/orazchollaev/invictus-national-manager/commit/e79dd3d538170e759a3b68d46a5ce705911a7a2d))
- **i18n:** add Thai, Persian, Uzbek, Dutch ([1c72af0](https://github.com/orazchollaev/invictus-national-manager/commit/1c72af08bfca4447b4dbbe3b90cd7fd3249fd831))
- **i18n:** add Turkish, Russian, Spanish, Brazilian Portuguese, Indonesian ([bb63519](https://github.com/orazchollaev/invictus-national-manager/commit/bb63519660259ccba90e11e97d5f3a0059820c36))
- **i18n:** default to device language on first launch ([e135e2f](https://github.com/orazchollaev/invictus-national-manager/commit/e135e2f8d6716e68695f58e91b9152f655815a17))
- **i18n:** flag in locale modules and a flag dropdown language picker ([3306b8d](https://github.com/orazchollaev/invictus-national-manager/commit/3306b8d3af37d7445b09a358daa2a576f8935b89))
- **mods:** add nations in the mod editor and make formats stretch to any team count ([d86cfac](https://github.com/orazchollaev/invictus-national-manager/commit/d86cfac95cd441ad0e7b7fbeef0776133e693607))

### 🔧 Maintenance

- bump gradle version ([55194cf](https://github.com/orazchollaev/invictus-national-manager/commit/55194cf2f6f95e50cf9449be531a608ccb104cc0))
- bump gradle version ([b9103d9](https://github.com/orazchollaev/invictus-national-manager/commit/b9103d97f14e0a72170650777f23afd869845952))

## [0.0.5](https://github.com/orazchollaev/invictus-national-manager/compare/v0.0.4...v0.0.5) (2026-10-06)

### 🚀 New Features

- add invitational tournaments, fans' support, rivalries and a faster day loop ([ff6100b](https://github.com/orazchollaev/invictus-national-manager/commit/ff6100b36845e5c3f76942dfbcdb030578918e4a))
- **career:** add job security option and manager face to new game ([906826b](https://github.com/orazchollaev/invictus-national-manager/commit/906826bd5c0763e17f167dbbf17130cd09f55a90))
- **coaches:** add coach ecosystem with sackings, vacancies and retirements ([68e653a](https://github.com/orazchollaev/invictus-national-manager/commit/68e653a795a8aac09ddba5962a70aa74f34f8047))
- **coaches:** add coach profile and coaches list pages ([3fae19e](https://github.com/orazchollaev/invictus-national-manager/commit/3fae19e3a7421d444cbc72d30ea87b5640328b81))
- **competitions:** add FIFA ASEAN Cup and Challenge Cup ([168d852](https://github.com/orazchollaev/invictus-national-manager/commit/168d852d22a8ed7856335228b3f2cb37e9792365))
- **competitions:** animate the draw with a pots screen, one-by-one mode and faster auto ([6b07f4f](https://github.com/orazchollaev/invictus-national-manager/commit/6b07f4fc561f1b2be3a35891f54a9f30bd949aea))
- **faces:** generate seeded facesjs faces by nationality ([1968586](https://github.com/orazchollaev/invictus-national-manager/commit/19685865631ca2d206a62b93c4afbd9bf8e91c80))
- **match:** possession-phase match engine with shot types and game state ([bcdf584](https://github.com/orazchollaev/invictus-national-manager/commit/bcdf584b41fcb1feb81a4257caef619e8a1a53a4))
- **mods:** edit a player's face feature by feature in the mod editor ([c515571](https://github.com/orazchollaev/invictus-national-manager/commit/c5155718364fe2db86daeb6d8724b5328e3fd183))
- **players:** detailed 1-99 attributes that drive the match engine and development ([23dc08a](https://github.com/orazchollaev/invictus-national-manager/commit/23dc08a36025676f00b1e9cdf90b5abda8877ae6))
- **squad:** require team setup before the first match ([8f90474](https://github.com/orazchollaev/invictus-national-manager/commit/8f90474eadfde7b1d36a6a720841b9688e46b4e7))
- **squad:** show player faces in lists and on the pitch ([b9fd8e9](https://github.com/orazchollaev/invictus-national-manager/commit/b9fd8e9d24604400290798b27070addbe4804f3a))

### 🐛 Bug Fixes

- **career:** start a career with no final warning set; fix stale tests ([c3dbde7](https://github.com/orazchollaev/invictus-national-manager/commit/c3dbde794a7f997adf5fe78011b6caa5f98006b3))
- **competitions:** skip friendlies between nations league finals semis and final ([b106701](https://github.com/orazchollaev/invictus-national-manager/commit/b10670132cd7c99c878e828772cf865724a472e2))
- **mods:** keep new mod sheet above the android navigation bar ([c8772d1](https://github.com/orazchollaev/invictus-national-manager/commit/c8772d11642fdf97f9266eaa7b15388f1e7e5b7a))
- **names:** use real Turkmen names for Turkmenistan ([ee62f87](https://github.com/orazchollaev/invictus-national-manager/commit/ee62f87a85622e10c983f9f66b446e95e6f23067))
- **players:** centre attribute shapes and develop from the starting ability ([23d6b08](https://github.com/orazchollaev/invictus-national-manager/commit/23d6b08ff39387683b151bd579165c0bed5de4ab))
- show one-name players whole and warn before leaving unsaved tactics ([b69eb0c](https://github.com/orazchollaev/invictus-national-manager/commit/b69eb0cacc12bf280553e7465ca62e1c2dba3cb4))

### ✅ Tests

- fix longrun.test env ([81963a8](https://github.com/orazchollaev/invictus-national-manager/commit/81963a8e0ff5363a25da2dbf3daac37717630f28))
- **match:** give the scout report render a pinia ([7789d26](https://github.com/orazchollaev/invictus-national-manager/commit/7789d26a844867b1b183033eaf849d1409e63808))

## [0.0.4](https://github.com/orazchollaev/invictus-national-manager/compare/v0.0.3...v0.0.4) (2026-10-02)

### 🚀 New Features

- **calendar:** list matches newest first ([12018de](https://github.com/orazchollaev/invictus-national-manager/commit/12018de92dd66f504c1efbf6be05f87bf1f1a685))
- **career:** allow the manager to resign ([f754c09](https://github.com/orazchollaev/invictus-national-manager/commit/f754c098722e91dd8d920abd96225e295953309a))
- **clubs:** use real clubs with slightly changed names ([1f492ae](https://github.com/orazchollaev/invictus-national-manager/commit/1f492ae1266c549cc28dcb3dd996c3d5752ccf95))
- **competitions:** explain UEFA's six-match group format ([ffca1c5](https://github.com/orazchollaev/invictus-national-manager/commit/ffca1c5c63adea814c9f1e9e943fa8035d2f2e9d))
- **competitions:** hide the best-placed ranking behind a button ([72848e0](https://github.com/orazchollaev/invictus-national-manager/commit/72848e0f13e210d3bbc91338e2bb95e34cdf4375))
- **competitions:** show who is through or out and the best-placed table ([fd1ce23](https://github.com/orazchollaev/invictus-national-manager/commit/fd1ce23e296b7644d7645823af04187a9b6270a0))
- **engine:** track ball side, lane and depth each minute ([92a5f25](https://github.com/orazchollaev/invictus-national-manager/commit/92a5f255bc52bced0cf01a0c895ae2c1222308b6))
- **home:** always show five matches in the strip ([90282eb](https://github.com/orazchollaev/invictus-national-manager/commit/90282eba7f0a8bde60ee199841fb813dcfb4c520))
- **home:** keep next match and last group visible between competitions ([f29d051](https://github.com/orazchollaev/invictus-national-manager/commit/f29d05164daf1f82c8a224f524adaddcc7787c06))
- **home:** simplify home page and add federation page ([2e5a64c](https://github.com/orazchollaev/invictus-national-manager/commit/2e5a64c848abbb9f1126f10abd624c8c34355e07))
- **i18n:** move all text to keys, add Portuguese and a language setting ([7b5cf1c](https://github.com/orazchollaev/invictus-national-manager/commit/7b5cf1c43a843f0f405fc98dca9103d1bfddaf03))
- **match:** attack lanes with arrows in the feed and zones in the stats ([15b1a30](https://github.com/orazchollaev/invictus-national-manager/commit/15b1a301f7ae1303f87da81ed15fa8472bd15d67))
- **match:** rebuild live screen with narration, ball pitch, key events and pressure bar ([60052d5](https://github.com/orazchollaev/invictus-national-manager/commit/60052d57819397aea8f9d5c027316c301ed9e81c))
- **match:** scouting report and assistant advice before each match ([d082fe5](https://github.com/orazchollaev/invictus-national-manager/commit/d082fe514199c668c8f2c68c26bbd23774597421))
- **match:** small strength boost for tournament hosts ([f91ab69](https://github.com/orazchollaev/invictus-national-manager/commit/f91ab69c214a470e84500714a1f2a68308f81cf3))
- **menu:** show the app version on the main menu ([a368491](https://github.com/orazchollaev/invictus-national-manager/commit/a368491104a5eefae169c1cf155b714e0e60931a))
- **mods:** add mod editor and custom game data ([8b81b15](https://github.com/orazchollaev/invictus-national-manager/commit/8b81b1542f1b08f72b7aaf5d166a09e6d487e5fd))
- **nations:** add honours tab with past tournament finishes ([dfb1334](https://github.com/orazchollaev/invictus-national-manager/commit/dfb1334e5b6388c186dfb7fb4a72bc1d49d90c86))
- **players:** add real players with slightly changed names ([55f0294](https://github.com/orazchollaev/invictus-national-manager/commit/55f029482817cd92a53ce9b88ffe1f064d71c586))
- **players:** archetypes and badges that shape the match ([4862e4e](https://github.com/orazchollaev/invictus-national-manager/commit/4862e4e4e381d0d1b79d2ef04628101b8f9b1d0a))
- **report:** add a sticky continue button ([a30e770](https://github.com/orazchollaev/invictus-national-manager/commit/a30e770e62f868704000a41b23e945bf756b8ac6))
- **settings:** drop the 10x live match speed ([09ecb67](https://github.com/orazchollaev/invictus-national-manager/commit/09ecb678d73d47169671ad5630e328bec90b2ed6))
- **squad:** chemistry and bonds between players ([172bd7b](https://github.com/orazchollaev/invictus-national-manager/commit/172bd7b3eeeaf0cc425d3372498d304fb83df3d1))
- **tactics:** roles, team instructions and matchups ([4c26dc9](https://github.com/orazchollaev/invictus-national-manager/commit/4c26dc90af94f49c7051225711c957efa2687594))

### 🐛 Bug Fixes

- **asian-cup:** keep third-round replacements out of Asian Cup qualifying ([1a64dea](https://github.com/orazchollaev/invictus-national-manager/commit/1a64dea8539a91123d5926b937ebe74289e4dea3))
- **career:** hold contracts and offers until finals end ([51b6b2d](https://github.com/orazchollaev/invictus-national-manager/commit/51b6b2d16ca6c45a9465f3a9fa61d9b535ebc44e))
- **competitions:** fewer European Qualifiers play-off ties ([191c2c0](https://github.com/orazchollaev/invictus-national-manager/commit/191c2c0c3b12f70815e0ac6c903d2f1a28062079))
- **competitions:** rotate hosts and pick neighbouring co-hosts ([9ae0374](https://github.com/orazchollaev/invictus-national-manager/commit/9ae0374c8cbb3de8b01da24ca1893dd04f69e24a))
- **competitions:** spread hosted tournaments over days and stop repeat hosts ([fb8b350](https://github.com/orazchollaev/invictus-national-manager/commit/fb8b350948209915cde32a6c171168ca47607528))
- **draw:** balance home and away runs, keep confederations apart, news on progress ([03df4e8](https://github.com/orazchollaev/invictus-national-manager/commit/03df4e8bbf1797ae42840b25bf33bfdc5ec7c730))
- **match:** pin the pre-match buttons to the bottom of the screen ([2b42e8f](https://github.com/orazchollaev/invictus-national-manager/commit/2b42e8fbbc21b857699cd06cb72eb383de31acf4))
- **match:** scroll the substitution sheet and show who goes off ([cf2efd8](https://github.com/orazchollaev/invictus-national-manager/commit/cf2efd8b96a4f169d5934ae345d269218489373d))
- **more:** match the action buttons to the menu links ([5dc3117](https://github.com/orazchollaev/invictus-national-manager/commit/5dc3117eecd7707e75b0a978f263e1d0cc15b4fb))
- **players:** slightly weaker youth intake for African nations ([28dc7de](https://github.com/orazchollaev/invictus-national-manager/commit/28dc7de7844150a2a34a43f9338d297befd87c89))
- **qualifying:** take group entrants from the preliminary round's draw ([bd514d1](https://github.com/orazchollaev/invictus-national-manager/commit/bd514d1becb1e62372cc7a9eeb3dc440a045b177))
- **world:** stop the same friendly opponents repeating ([c6c6b06](https://github.com/orazchollaev/invictus-national-manager/commit/c6c6b06b10f2158db6fd86a2b3c56cbd9e9be712))
- **zones:** shift European qualifying places down past hosts ([f997429](https://github.com/orazchollaev/invictus-national-manager/commit/f99742922d95cb50aed61357adbb92f72c9832d4))

### 🔧 Maintenance

- bump gradle ([19e23cb](https://github.com/orazchollaev/invictus-national-manager/commit/19e23cb5f35e6925eaac0f2c3594e9e8986ba2e2))
- merge ([2755d2f](https://github.com/orazchollaev/invictus-national-manager/commit/2755d2f8d7e95d9dc41ec47b3817d529230058f2))

### ✅ Tests

- **career:** count only World Cup call-ups before August ([419c649](https://github.com/orazchollaev/invictus-national-manager/commit/419c649b4dc17027f149ab642011598af9ae678a))

## [0.0.3](https://github.com/orazchollaev/invictus-national-manager/compare/v0.0.2...v0.0.3) (2026-09-30)

### 🚀 New Features

- **career:** board meetings, competition reviews, final warnings, contracts and milestones ([478359f](https://github.com/orazchollaev/invictus-national-manager/commit/478359f526b56b41ed504a2816c702f0789ccfe3))
- **career:** reputation grows steadily and losses are softened ([05c7309](https://github.com/orazchollaev/invictus-national-manager/commit/05c73091e45c2609568958f0520d6f112c17c487))
- **career:** review, farewell and career pages ([1d5da91](https://github.com/orazchollaev/invictus-national-manager/commit/1d5da919b83b10ae53587536438343ae73880351))
- **career:** start out of work with a chosen reputation and flags in the nationality picker ([ba2c82b](https://github.com/orazchollaev/invictus-national-manager/commit/ba2c82b026490f94241218d65980902f9c00023e))
- **core:** board meeting, youth intake and final warning popups ([fe67149](https://github.com/orazchollaev/invictus-national-manager/commit/fe6714935dded943d9d477f85c914b42a3387914))
- **match:** give the user's nation a small edge in matches ([3d15135](https://github.com/orazchollaev/invictus-national-manager/commit/3d15135c1b9298f2b2fecdfe16593c33052a5e87))
- **players:** international minutes speed up development and attract bigger clubs ([e550d45](https://github.com/orazchollaev/invictus-national-manager/commit/e550d4505fcef50d2d57c0175e7f106b8b2f3345))
- **squad:** prospects page with watchlist ([1513216](https://github.com/orazchollaev/invictus-national-manager/commit/1513216496d08e490fc3a6cdf43c100f690fae1c))
- **squad:** show injury and suspension badges on the pitch ([90dc252](https://github.com/orazchollaev/invictus-national-manager/commit/90dc25296c0229bfb109b11b8de7a265c3048634))

### 🐛 Bug Fixes

- **android:** mirror real window insets onto CSS safe-area vars ([d6a0c3d](https://github.com/orazchollaev/invictus-national-manager/commit/d6a0c3dde1b56a0e3418d15e6db0b62a77d609c9))
- **engine:** stop repeat call-up prompts and unresolved play-off slots ([6439ba8](https://github.com/orazchollaev/invictus-national-manager/commit/6439ba8b2a37c5290c9b278b4e577419932ace3c))
- **match:** block early kick-offs and incomplete starting elevens ([d53c983](https://github.com/orazchollaev/invictus-national-manager/commit/d53c983e843871c06da3d851805cb5c04909cc49))
- **squad:** allow suspended players in call-ups ([5bedc8c](https://github.com/orazchollaev/invictus-national-manager/commit/5bedc8cc550af9e3f04a4f02f09374e009a3ac4e))
- **ui:** remove page and navigation transitions ([b1cb23e](https://github.com/orazchollaev/invictus-national-manager/commit/b1cb23e0e7b1938d67a78ae0cf7995aa07711e82))

### 🔧 Maintenance

- build bugs fixed ([680207d](https://github.com/orazchollaev/invictus-national-manager/commit/680207dd607f437c2207290682e42346719beb1d))
- **gradle:** bump gradle version ([5e7f30c](https://github.com/orazchollaev/invictus-national-manager/commit/5e7f30caecd1bf12d25bfad8bc0a92d01a6e825c))
- **release:** bump versionCode/versionName to 2 / 0.0.2 ([fca8c98](https://github.com/orazchollaev/invictus-national-manager/commit/fca8c98a72ccb43a5c29b1b20ea263f38e7dcdfe))

## [0.0.2](https://github.com/orazchollaev/invictus-national-manager/compare/v0.0.1...v0.0.2) (2026-09-28)

### 🚀 New Features

- **core:** job offer and hosting popups ([0265b11](https://github.com/orazchollaev/invictus-national-manager/commit/0265b113e3b0c0426895e3b1610d24aedc9e2963))
- **engine:** real concacaf nations league, gold cup route and non-fifa teams ([adb8cf5](https://github.com/orazchollaev/invictus-national-manager/commit/adb8cf510f23dfb8ded9912f06e0480a9d658061))
- **engine:** stadiums, hosting requirements and job offer interrupts ([621d6e9](https://github.com/orazchollaev/invictus-national-manager/commit/621d6e9613268fe7bcd2214eea276851c73ec86b))
- **engine:** uefa formats from the 2026-27 nations league onwards ([c311ce3](https://github.com/orazchollaev/invictus-national-manager/commit/c311ce35e6e5fb52054a8845e4a2a82101cd826d))
- **stadiums:** stadiums page with hosting readiness and bids ([2f1403a](https://github.com/orazchollaev/invictus-national-manager/commit/2f1403a3656dfed8c36b13c9c799a93f42eb903d))

### 🐛 Bug Fixes

- **data:** real 2026-27 nations league and concacaf league c draws ([b0bfdc5](https://github.com/orazchollaev/invictus-national-manager/commit/b0bfdc58e12bc75cf7564f0bfd630adaf3a0e592))
- **home:** keep a draw's fixtures hidden until it has been watched ([2e775f9](https://github.com/orazchollaev/invictus-national-manager/commit/2e775f9c32f346ec8fbf26ea6243a93cb2c7191b))
- **layout:** remove stray scroll on android caused by 100vh ([437a9e9](https://github.com/orazchollaev/invictus-national-manager/commit/437a9e9ee836a2d4b7f0d7f9bc4c66fd2a4016e7)), references [#app](https://github.com/orazchollaev/invictus-national-manager/issues/app)
- **squad:** make the tactics player picker scroll and filter by position ([e8b2d13](https://github.com/orazchollaev/invictus-national-manager/commit/e8b2d13cb50f7acc8d147bec5b5dd03e03a83896))

### 🔧 Maintenance

- **android:** add firebase analytics ([4ec1398](https://github.com/orazchollaev/invictus-national-manager/commit/4ec13985cf1c1447c54d7c6ba204ff404b3fc6df))

### 📚 Documentation

- add readme ([fbec9cb](https://github.com/orazchollaev/invictus-national-manager/commit/fbec9cb4d0d9c747d2fbcc1fff8606d5a4a21cb9))
- stadiums, hosting and uefa format changes ([92a8ee9](https://github.com/orazchollaev/invictus-national-manager/commit/92a8ee95cc7cb42fbafdf9f5e4c63b275445e688))

### 🎨 Styles

- **ui:** fade-only page transitions and tighter section headers ([3357191](https://github.com/orazchollaev/invictus-national-manager/commit/3357191ad3b48ac6ed60095046244812fc3d129c))

## 0.0.1 (2026-09-27)

### 🚀 New Features

- **android:** add capacitor android platform with the trophy logo as icon and splash ([93606a5](https://github.com/orazchollaev/invictus-national-manager/commit/93606a56be5ae26eee56843934f8249b33eb900e))
- **app:** add world store, save slots, settings and routing ([36d3354](https://github.com/orazchollaev/invictus-national-manager/commit/36d335454e2be6ad6b48868ff766b455060e5e49))
- **career:** add asian cup objectives and name objectives after the finals ([e863e47](https://github.com/orazchollaev/invictus-national-manager/commit/e863e4709a3bdc6bacf9bf10ffe7d940f150fbcc))
- **career:** add main menu, new game, load game and career pages ([4b853b1](https://github.com/orazchollaev/invictus-national-manager/commit/4b853b15cabe9e2ff4ab35eda48be7a88a503b97))
- **competitions:** add competitions, standings zones, live draw, ranking and honours ([f215ec9](https://github.com/orazchollaev/invictus-national-manager/commit/f215ec94e0dbeebc09c4ae487e4f3f8d098b5985))
- **core:** add home dashboard, more menu and shared page components ([1afad94](https://github.com/orazchollaev/invictus-national-manager/commit/1afad9414db2b032a8494cb2085eba5c4268ee9e))
- **data:** add deterministic world generator and static game data ([f2edd30](https://github.com/orazchollaev/invictus-national-manager/commit/f2edd302358db898c5b1fe18a8ab50d4afd62671))
- **engine:** add calendar, fifa ranking and competition runtime ([1ff0d53](https://github.com/orazchollaev/invictus-national-manager/commit/1ff0d5339602bf6f9e25396aeafc03682ec8b1d4))
- **engine:** add player lifecycle, club market and ai squad selection ([881701c](https://github.com/orazchollaev/invictus-national-manager/commit/881701c30b5f517cde3109e6966f122ccc493a97))
- **engine:** add seeded rng and minute-by-minute match engine ([448678b](https://github.com/orazchollaev/invictus-national-manager/commit/448678b7c663dac5df148145a1ed59c077c6a7c9))
- **engine:** add world simulation, federations and manager career ([f98c3dc](https://github.com/orazchollaev/invictus-national-manager/commit/f98c3dcba7db35b4f436fac54f42a2c31de7f289))
- **engine:** create finals years ahead so hosts are announced early ([aa7979c](https://github.com/orazchollaev/invictus-national-manager/commit/aa7979ceed27a766be15a5e480ce89d97c61a7d8))
- **engine:** draw finals before the last play-offs with placeholders for open places ([ab9acc3](https://github.com/orazchollaev/invictus-national-manager/commit/ab9acc3dd2a80da3f3f04ca1e2f24679b933d2ba))
- **engine:** real afc qualifying rounds, asian cup qualifying and host-led draws ([12bd4a1](https://github.com/orazchollaev/invictus-national-manager/commit/12bd4a1a27067885126526812cda12a7df8f7f14))
- **engine:** route uefa world cup and euro play-offs through the nations league ([e0c8f53](https://github.com/orazchollaev/invictus-national-manager/commit/e0c8f53d45efe12cf460035a7833968e1fbb6a14))
- **match:** add live text commentary match and match report ([5f2083f](https://github.com/orazchollaev/invictus-national-manager/commit/5f2083f3510c43f9146d5e754d9ca3bc3e0a92b0))
- **nations:** add nation profiles and flags ([b64d7e0](https://github.com/orazchollaev/invictus-national-manager/commit/b64d7e01a8fcc47828c9eda2f51f9f390ac4880b))
- **news:** add inbox ([a625cba](https://github.com/orazchollaev/invictus-national-manager/commit/a625cba6403d6865073f15a69e190b0cd22e59c1))
- **squad:** add squad, call-up, tactics and player pages ([86332e1](https://github.com/orazchollaev/invictus-national-manager/commit/86332e11452f099f17f0e72d6959ad0f66a62cc7))
- **ui:** add design system, layout shell and global styles ([5a0e963](https://github.com/orazchollaev/invictus-national-manager/commit/5a0e9633933ee078ccc55e13cd3cfc8a9bccfbbe))
- **ui:** show draw placeholders in tables, fixtures and draws ([efebcba](https://github.com/orazchollaev/invictus-national-manager/commit/efebcbae1b04dc3f0174359937f05debed939c0e))
- **ui:** use the new trophy logo on the main menu and favicon ([110dc33](https://github.com/orazchollaev/invictus-national-manager/commit/110dc3360a2c4327f9eca4ca05ecbb8ac45ed1f0))

### 🐛 Bug Fixes

- **engine:** re-draw a pot when confederation limits cannot be met ([1d7b46b](https://github.com/orazchollaev/invictus-national-manager/commit/1d7b46b69877c207eadaea26f7cf45c81fb3b7a8))
- **engine:** serve suspensions even when the player is left out of the squad ([35be710](https://github.com/orazchollaev/invictus-national-manager/commit/35be710b1aa11d6155fcfcbe0b6979310c6001e2))

### 🔧 Maintenance

- ignore typescript build info ([6dab30d](https://github.com/orazchollaev/invictus-national-manager/commit/6dab30db775fdf0951f58ab42fc0c304b15380c3))
- rename package to invictus-national-manager and raise chunk size warning limit ([19b371d](https://github.com/orazchollaev/invictus-national-manager/commit/19b371dd68e269dc29e887540af5bcd7b78829de))
- set up project tooling and configuration ([871a31c](https://github.com/orazchollaev/invictus-national-manager/commit/871a31ca7cde62d39d552296d233c3811a426fd6))

### 📚 Documentation

- add project guide and architecture notes ([42ecef7](https://github.com/orazchollaev/invictus-national-manager/commit/42ecef73ccc3fa169f4484103bf3c516e1ac90ad))

### ✅ Tests

- **app:** check table zones against real outcomes and render every page ([bd31ada](https://github.com/orazchollaev/invictus-national-manager/commit/bd31adaaf268435e81b54c9e68506ce09c7c6ff8))
- **engine:** add multi-year soak and twenty-season stability runs ([b34a4b1](https://github.com/orazchollaev/invictus-national-manager/commit/b34a4b1908a8e4334e2a82d60a46dcc4f59fc811))
- **engine:** calibrate the match engine and check determinism ([671c4b5](https://github.com/orazchollaev/invictus-national-manager/commit/671c4b5eb0022a2b207b592bff00face7f770529))
- **engine:** cover play-off placeholders and nations league routes ([bfab703](https://github.com/orazchollaev/invictus-national-manager/commit/bfab703eb6ff711a6fc088576b536e8ab69af8ae))
- **engine:** cover player development, retirement, youth and clubs ([304a822](https://github.com/orazchollaev/invictus-national-manager/commit/304a822afa49dd21c3dc5174391d823968d2eec1))
- **engine:** cover rng, calendar, ranking, draws and standings ([c002f5d](https://github.com/orazchollaev/invictus-national-manager/commit/c002f5df25052d44d5647a44b66b77d99f155c2e))
- **engine:** cover world rules, federations, career and commentary ([7bb547f](https://github.com/orazchollaev/invictus-national-manager/commit/7bb547f1fcf1270f6574b74d7a0d56c47c5da189))
- keep absolute asset urls out of module resolution under vitest ([bf35c30](https://github.com/orazchollaev/invictus-national-manager/commit/bf35c30afd3f72f6a1eb09f83eb20740ccb17d55))
- raise test and hook timeouts for slow shared build machines ([45e36a1](https://github.com/orazchollaev/invictus-national-manager/commit/45e36a1780b1607d6bb9f267fd11ce58f74983a4))
