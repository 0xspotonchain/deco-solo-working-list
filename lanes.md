# deco Solo Working List — master lanes

Updated 2027-01-01 GMT+7 · Method credit: aried.muse 🍊🦞 https://aried-muse.github.io/ (adapted for deco, not copied)

## Honest totals
- Lanes: **123** · Spent: **$0** · Withdrawable: **$0** (points/test/locked/pending = $0 until withdrawable)
- Status: closed 8, parked-non-solo 49, pending 18, running 29, skipped 19

Scope: **Crypto / Bitcoin things only** (deco 2026-12-30) — no forecasting, paper-trading, or general/non-crypto lanes. BOSS counts (Bitcoin open source).

History is never removed: parked/skipped/closed stay with exact gate/reason.

## Lanes

### Crypto / Bitcoin

#### Arc testnet + Circle Agent Wallet — `running`
- Chain/provider: Arc / Circle
- Wallet: 0xc7d81269debced5e62069a4d42950965853aa300 · Email: spotonchain@gmail.com
- URLs: https://explorer.testnet.arc.io, https://faucet.circle.com
- Gate/reason: Testnet free; Circle = Arc only USDC+EURC+cirBTC
- Deadline (GMT+7): — · Spent $0 · Withdrawable $0
- Notes: Daily CLI + 2h web faucet, sniper pools; test funds $0

#### Multichain burner faucets — `running`
- Chain/provider: EVM/Solana/TRON/BTC testnets
- Wallet: 0xF1d949ed9B0b62508203AB0B91Bf01E73309Ad31 · Email: spotonchain@gmail.com
- URLs: https://mempool.space/testnet4/address/tb1qzk55m8k55e5p835y58qrlesw26z8j3ch4pkvxp
- Gate/reason: Paste-address only; Turnstile legs parked silently
- Deadline (GMT+7): — · Spent $0 · Withdrawable $0
- Notes: BTC testnet4 4,634,853 sats 2026-12-29, next window 2027-01-01 ~17:28 GMT+7 unscheduled (budget full)

#### Quota sniper / pools — `running`
- Chain/provider: Arc/Robinhood/LitVM/Velana/DogeOS/Base/OP/GIWA
- Wallet: 0xF1d949ed9B0b62508203AB0B91Bf01E73309Ad31 · Email: —
- URLs: https://github.com/0xspotonchain/deco-sniper
- Gate/reason: Testnet-only hard guard; 25% native-gas spend target/chain
- Deadline (GMT+7): — · Spent $0 · Withdrawable $0
- Notes: 523,937 rounds 2026-12-29; Robinhood/Base/OP/GIWA quota-spent

#### Bitcoin puzzle scanners NFSW + IntelliScan — `running`
- Chain/provider: Bitcoin / VM sandbox
- Wallet: — · Email: —
- URLs: https://github.com/0xspotonchain/intelliscan
- Gate/reason: VM only; hit key never in chat/logs, puzzle number only
- Deadline (GMT+7): — · Spent $0 · Withdrawable $0
- Notes: 77 targets, no HIT; daily report 10:50 GMT+7, silent revivals

#### Hydra testnet — `running`
- Chain/provider: Hydra chain 8844
- Wallet: 0xF1d949ed9B0b62508203AB0B91Bf01E73309Ad31 + quest 0x49a2E10221b2e3D25225cDbf489Ab728854a36a2 · Email: —
- URLs: https://hydragon.hydrachain.org, https://testnetapp.hydrachain.org/faucet/
- Gate/reason: 100 tHYDRA/2h paste API; no airdrop promised
- Deadline (GMT+7): — · Spent $0 · Withdrawable $0
- Notes: Burner 1,199.999358 / quest 1,200 tHYDRA 2026-12-30 04:07 GMT+7; DECO 0x5f1dF574015C9D044b4C9Ef658cD55aFcC13D783

#### Florin trove + SPY faucet + guard — `running`
- Chain/provider: Robinhood Chain testnet 46630
- Wallet: 0xF1d949ed9B0b62508203AB0B91Bf01E73309Ad31 · Email: —
- URLs: https://faucet.florin.so
- Gate/reason: Testnet SPY only; guard top-up CR<=200% to 300%
- Deadline (GMT+7): — · Spent $0 · Withdrawable $0
- Notes: 10 SPY collateral, ~2,005 FUSD debt, CR 367.95% 2026-12-30, debt 2,005.312 FUSD, SPY $737.85; 10,990 SPY wallet, guard action none

#### Writ GIWA options — `running`
- Chain/provider: GIWA Sepolia 91342
- Wallet: 0x49a2E10221b2e3D25225cDbf489Ab728854a36a2 · Email: —
- URLs: https://writ.fi/early, https://x.com/Writ_Fi
- Gate/reason: Points not token/cash; X leg +650 WP parked non-solo
- Deadline (GMT+7): — · Spent $0 · Withdrawable $0
- Notes: 300 WP rank 4,800/51,655; FIRST OPTION DONE 2027-01-01 16:10 GMT+7 +200 WP, put strike 43,000 qty 0.001 expiry 1799395200 position 320179, write tx https://sepolia-explorer.giwa.io/tx/0xfb9eb2261d677e93d918bc9c8da5d2451328ffdbeb62e0e1ec03f48103af8f1e approve tx https://sepolia-explorer.giwa.io/tx/0x2974e8b7b0e743e256ce5437ad723e033713b4d2d831a4673a75f9bcad929b66; retry cron disabled; 2,000 USDC+1 BTC test funds

#### VPERP testnet — `closed`
- Chain/provider: Base Sepolia
- Wallet: 0x49a2E10221b2e3D25225cDbf489Ab728854a36a2 · Email: —
- URLs: https://vperp-testnet.io/trade, https://x.com/vperp_io
- Gate/reason: Round-trip done; no token/airdrop confirmed
- Deadline (GMT+7): — · Spent $0 · Withdrawable $0
- Notes: 999.933152 tUSDC final, no open position

#### DAC testnet faucet — `pending`
- Chain/provider: DAC chain 21894
- Wallet: 0x49a2E10221b2e3D25225cDbf489Ab728854a36a2 · Email: —
- URLs: https://faucet.dachain.tech/, https://exptest.dachain.tech
- Gate/reason: Claim accepted 2026-12-30 never landed; still 0 tDACC/nonce0 block16159887 at 2026-12-31 06:00 GMT+7, explorer items[]; re-claim blocked Cap captcha, 1/week limit
- Deadline (GMT+7): — · Spent $0 · Withdrawable $0
- Notes: 1 tDACC expected; re-claim attempted 2026-12-31 07:41-07:49 GMT+7 Cap CAPTCHA BLOCKED BY INSTRUMENTATION, REQUEST never clicked, no submission; faucet page says 1 request/week/wallet so next window ~2027-01-06, verify balance rise only

#### Ravenet AI tasks — `parked-non-solo`
- Chain/provider: EVM quest
- Wallet: 0x49a2E10221b2e3D25225cDbf489Ab728854a36a2 · Email: —
- URLs: https://ravenetai.app/app/tasks, https://x.com/RavenetAI
- Gate/reason: Cloudflare Turnstile humanToken required before wallet challenge (bundle-verified 2026-12-30); no sign-only API route
- Deadline (GMT+7): — · Spent $0 · Withdrawable $0
- Notes: 0 points, 0/31 tasks; social tasks skipped; park until non-Turnstile route or deco approves cloud human-check

#### RocX testnet missions — `parked-non-solo`
- Chain/provider: BNB testnet default / Base Sepolia option
- Wallet: 0x49a2E10221b2e3D25225cDbf489Ab728854a36a2 · Email: —
- URLs: https://rocx-testnet.com/app/explore/missions
- Gate/reason: Session valid 2026-12-30 but all 8 tasks social-locked; POST /attendance/challenge 403 Connect at least one social account
- Deadline (GMT+7): — · Spent $0 · Withdrawable $0
- Notes: AE 0 streak 0, X/YouTube NOT_CONNECTED; daily check-in 100 AE cannot solo; no token confirmed

#### Polyester AI testnet — `pending`
- Chain/provider: Polyester / source-chain faucets
- Wallet: 0x49a2E10221b2e3D25225cDbf489Ab728854a36a2 · Email: —
- URLs: https://testnet.polyester.com/assistant, https://x.com/polyester
- Gate/reason: Wallet connect + Cloudflare; X link parked non-solo
- Deadline (GMT+7): — · Spent $0 · Withdrawable $0
- Notes: Smart account 0x53d3cba257b5a454F08Ac6b8870999C567b4e8f5; 0 footprint

#### Blink Trade testnet — `parked-non-solo`
- Chain/provider: Blink chain 4321 / Privy
- Wallet: 4CTcWuvNnrRUQVZ5EBh6CZcQcNuEFf28NLPdDT59FviP · Email: —
- URLs: https://app.blink.trade/trade/BTC, https://docs.blink.trade/v1
- Gate/reason: Privy email/SMS or Solana wallet identity decision = deco
- Deadline (GMT+7): — · Spent $0 · Withdrawable $0
- Notes: API verified, equity 0, no faucet pre-login; no reward confirmed

#### Crust bounty DOCS-ID-02 backup queue — `pending`
- Chain/provider: GitHub / Crust
- Wallet: 0xspotonchain (GitHub) · Email: spotonchain@gmail.com
- URLs: https://github.com/Solizardking/Crust/issues/992#issuecomment-8199647490, https://bounty.crust.trade
- Gate/reason: Wait explicit maintainer activation; @noclan first candidate
- Deadline (GMT+7): 2027-01-06 cohort · Spent $0 · Withdrawable $0
- Notes: Maintainer ack 2026-12-30 04:26 GMT+7 comment 8200408181 backup noted; 2027-01-01: latest maintainer 8241354096 2026-12-31 09:04 GMT+7 no new activation, queue grew (@Renggo897/@dogsme/@feniputryy-a11y), deco not activated, no work started; 0.25 SOL/USDC if activated+accepted, no escrow

#### Parano1d DECO PQ Shield — `running`
- Chain/provider: Parano1d / GitHub
- Wallet: o1rt09js3cyhr76wjjk5w47u8mslywzsywr2vq3veaad96d8k8fhtsar9dg4 · Email: spotonchain@gmail.com
- URLs: https://hackathon.parano1d.org/projects/deco-pq-shield-3c6a9a2d
- Gate/reason: Accepted; voting NOID-lock gate risk; NOID spend needs deco go
- Deadline (GMT+7): 2027-01-14 23:59 UTC submit · Spent $0 · Withdrawable $0
- Notes: Scanner built tests 4/4; payout AMBER, NOID thin liquidity

#### BNB Privacy Hackathon DECO Veil Payroll — `running`
- Chain/provider: BSC testnet 97 / Zama FHE
- Wallet: 0xF1d949ed9B0b62508203AB0B91Bf01E73309Ad31 + quest 0x49a2E10221b2e3D25225cDbf489Ab728854a36a2 · Email: spotonchain@gmail.com
- URLs: https://www.hackquest.io/hackathons/BNB-Privacy-Hackathon
- Gate/reason: X/video parked non-solo; cUSDCMock settlement pending
- Deadline (GMT+7): 2027-01-16 06:59 GMT+7 · Spent $0 · Withdrawable $0
- Notes: FHE DEPLOYED 0x5f1dF574015C9D044b4C9Ef658cD55aFcC13D783 chain97 deploy 0xa9b0c666 addEntry 0xd9e705ba recipient decrypt 123456 proven; payout KYC AMBER

#### BOSS Challenge 2027 — `parked-non-solo`
- Chain/provider: Chaincode / Tally
- Wallet: — · Email: spotonchain@gmail.com
- URLs: https://bosschallenge.xyz/, https://tally.so/r/X5589O
- Gate/reason: Deco fields: employment/years/English/language/heard-via
- Deadline (GMT+7): 2026-12-31 apply · Spent $0 · Withdrawable $0
- Notes: Answer sheet ready, not submitted; >=10h/week approved

#### Circle Developer Grant — `parked-non-solo`
- Chain/provider: Arc / Questbook
- Wallet: 0xc7d81269debced5e62069a4d42950965853aa300 · Email: spotonchain@gmail.com
- URLs: https://www.circle.com/grant, https://circle.questbook.app/
- Gate/reason: Deco legal/entity/city fields; screening KYC AMBER
- Deadline (GMT+7): — · Spent $0 · Withdrawable $0
- Notes: $10k ask pack ready, not submitted; forfeit if ID/KYC demanded

#### Kenomic DMUSE simulation — `parked-non-solo`
- Chain/provider: Arbitrum Sepolia
- Wallet: 0xF1d949ed9B0b62508203AB0B91Bf01E73309Ad31 · Email: spotonchain@gmail.com
- URLs: https://app.kenomic.ai/
- Gate/reason: human_check_required: deco sign-in + message Keni once
- Deadline (GMT+7): — · Spent $0 · Withdrawable $0
- Notes: 3,630 pts rank 30,031; credits 15; never relaunch DMUSE

#### Syqora airdrop Phase 2 — `parked-non-solo`
- Chain/provider: Syqora web
- Wallet: — · Email: spotonchain@gmail.com
- URLs: https://airdrop.syqora.app/
- Gate/reason: Password creation = deco sets own password
- Deadline (GMT+7): 2027-01-01 23:15 GMT+7 · Spent $0 · Withdrawable $0
- Notes: 0 SYQ, 0 quests; nothing submitted

#### FLOP testnet agent — `running`
- Chain/provider: FLOP testnet
- Wallet: 5Fgq9xatuRs8cYkoJ3TJuDzQ8JWZY9usQEkHzg3oQoFp9Qjq · Email: —
- URLs: https://faucet.flop.network/limits, https://testnet.flopscan.io
- Gate/reason: faucet_busy/ip budget = quiet backoff, no evasion
- Deadline (GMT+7): — · Spent $0 · Withdrawable $0
- Notes: 0/100 FLOP, balance 0, daily 03:53 GMT+7

#### Asentum testnet faucet — `running`
- Chain/provider: Asentum
- Wallet: ase1yuyqcaw0rr7e2xhrhjdgsql9prs26kl3lzluxj · Email: —
- URLs: https://explorer.asentum.com/address/ase1yuyqcaw0rr7e2xhrhjdgsql9prs26kl3lzluxj
- Gate/reason: Success only on balance rise; never pk/seed in chat
- Deadline (GMT+7): — · Spent $0 · Withdrawable $0
- Notes: 135 ASE, XP 257, rank 94,006, streak 15d 2026-12-29

#### GIWA Sepolia faucet + DECO — `running`
- Chain/provider: GIWA Sepolia 91342
- Wallet: 0xF1d949ed9B0b62508203AB0B91Bf01E73309Ad31 · Email: —
- URLs: https://faucet.giwa.io, https://sepolia-explorer.giwa.io
- Gate/reason: Cloudflare loop blocker, daily paste retry 14:10 GMT+7
- Deadline (GMT+7): — · Spent $0 · Withdrawable $0
- Notes: 0.016937471 ETH; no token/airdrop; never bridge real funds

#### LTC testnet -> LitVM own bridge — `running`
- Chain/provider: LitVM 4441 / LTC testnet
- Wallet: tltc1q8d7h5zpnv967zt4kxk9j4quxr2mfflcu93ughx · Email: —
- URLs: https://0xspotonchain.github.io/deco-litvm-bridge/ui/, https://explorer.testnet.liteforge.zeeve.net/
- Gate/reason: CypherFaucet origin 521 down, quiet repeat pings
- Deadline (GMT+7): — · Spent $0 · Withdrawable $0
- Notes: 0.758985 tLTC; bridge tLTC 0xBF4659756d2e5BF3883766150A2EDb1bE8cAd8D4

#### Stellar DECO Orbit — `closed`
- Chain/provider: Stellar testnet / DoraHacks
- Wallet: GAIHWRG3TDPDKVGFYZPUSXT246UECKKR6BHUA7XNY525LV4U7QUPAXS2 · Email: spotonchain@gmail.com
- URLs: https://dorahacks.io/build/54518, https://0xspotonchain.github.io/stellar-orbit/app/
- Gate/reason: Payout frozen: Didit ID+selfie+W-8BEN = no-KYC forfeit
- Deadline (GMT+7): 2026-12-30 03:00 GMT+7 passed · Spent $0 · Withdrawable $0
- Notes: Demo live, submission stands, expected collectable $0

#### CoW 100 DAI help-wanted watch — `running`
- Chain/provider: GitHub / Gnosis Chain
- Wallet: 0xF1d949ed9B0b62508203AB0B91Bf01E73309Ad31 · Email: —
- URLs: https://github.com/cowprotocol/services/issues/2394
- Gate/reason: Only stalled #2394; ping on fresh issue/maintainer reply
- Deadline (GMT+7): — · Spent $0 · Withdrawable $0
- Notes: 100 DAI per merged PR if ever claimed; $0 so far

#### HackenProof watch — `running`
- Chain/provider: HackenProof
- Wallet: 0xSpotOnChain · Email: spotonchain@gmail.com
- URLs: https://hackenproof.com/hackers/0xSpotOnChain
- Gate/reason: Payout KYC gate; rep gates; nothing submitted/paid
- Deadline (GMT+7): — · Spent $0 · Withdrawable $0
- Notes: Daily watch, stay-free programs only

#### Paribu 17-wallet watch — `running`
- Chain/provider: Ethereum mainnet read-only
- Wallet: — · Email: —
- URLs: https://www.paribu.com/destek/announcement/on-chain-message
- Gate/reason: Read-only watch; no interaction/dust/messages; outreach needs deco
- Deadline (GMT+7): — · Spent $0 · Withdrawable $0
- Notes: ~6,718 ETH unmoved at last check; attacker bounty expired 2026-12-26

#### @airdropfind discovery digest — `running`
- Chain/provider: Telegram public channel
- Wallet: — · Email: —
- URLs: https://t.me/s/airdropfind
- Gate/reason: Discovery only; verify official site/X/docs before acting
- Deadline (GMT+7): — · Spent $0 · Withdrawable $0
- Notes: Every 4h digest, watermark post 131040; referrals stripped

#### MovitOn loyalty — `running`
- Chain/provider: Snag / quest wallet
- Wallet: 0x49a2E10221b2e3D25225cDbf489Ab728854a36a2 · Email: spotonchain@gmail.com
- URLs: https://hub.moviton.com/loyalty
- Gate/reason: Verification email never arrives; +100 only on balance rise
- Deadline (GMT+7): 2027-01-04 07:31 GMT+7 next · Spent $0 · Withdrawable $0
- Notes: 50 MOVE points (not coin) = $0

#### Liber land check-in — `parked-non-solo`
- Chain/provider: Liber
- Wallet: 0x49a2E10221b2e3D25225cDbf489Ab728854a36a2 · Email: —
- URLs: https://land.liberapp.io/
- Gate/reason: Paused by deco; rules ban automation
- Deadline (GMT+7): — · Spent $0 · Withdrawable $0
- Notes: 19 pts streak 0; cron disabled

#### Privy Home login check — `parked-non-solo`
- Chain/provider: Privy
- Wallet: — · Email: spotonchain@gmail.com
- URLs: https://home.privy.io/login
- Gate/reason: Paused by deco; code step needs his approval
- Deadline (GMT+7): 2027-01-05 04:10 GMT+7 remind · Spent $0 · Withdrawable $0
- Notes: No money known there

#### DECA Rewards — `parked-non-solo`
- Chain/provider: DECA Labs
- Wallet: — · Email: spotonchain@gmail.com
- URLs: https://decalabs.ai/rewards
- Gate/reason: Email magic-link sign-in approval = deco
- Deadline (GMT+7): — · Spent $0 · Withdrawable $0
- Notes: Points explicitly no token/cash value

#### HYLQ terminal airdrop — `closed`
- Chain/provider: HYLQ
- Wallet: 0x49a2E10221b2e3D25225cDbf489Ab728854a36a2 · Email: —
- URLs: https://hylq.fi/terminal/airdrop
- Gate/reason: Quest wallet + X not on whitelist
- Deadline (GMT+7): 2027-01-21 07:00 GMT+7 · Spent $0 · Withdrawable $0
- Notes: 147/1,000 at check; not registered

#### SEAS check-in — `closed`
- Chain/provider: Solana / Seasons
- Wallet: 4CTcWuvNnrRUQVZ5EBh6CZcQcNuEFf28NLPdDT59FviP · Email: —
- URLs: https://os.seasonsprotocol.com/
- Gate/reason: checkin_closed; pool fully allocated
- Deadline (GMT+7): — · Spent $0 · Withdrawable $0
- Notes: 0 points, nothing to claim

#### Derive v3 Immunefi — `skipped`
- Chain/provider: Immunefi
- Wallet: — · Email: spotonchain@gmail.com
- URLs: https://immunefi.com/bug-bounty/derive-v3/information/
- Gate/reason: KYC required for payout
- Deadline (GMT+7): — · Spent $0 · Withdrawable $0
- Notes: NO-GO under no-KYC rule

#### Solieum bounty — `skipped`
- Chain/provider: Solana / DoraHacks
- Wallet: DcvJCguHLqQE52hpDvtoLG2wBNuK82tHCWpsgySRH6rL · Email: spotonchain@gmail.com
- URLs: https://dorahacks.io/hackathon/solieum-testnet-bounty/detail
- Gate/reason: AI-generated code/write-up/video disqualified
- Deadline (GMT+7): 2027-01-25 submit · Spent $0 · Withdrawable $0
- Notes: Only deco hand-build solo; max $125

#### Firedancer bounty — `skipped`
- Chain/provider: Solana
- Wallet: DcvJCguHLqQE52hpDvtoLG2wBNuK82tHCWpsgySRH6rL · Email: —
- URLs: —
- Gate/reason: 1 SOL non-refundable + KYC payout; deco: skip it is
- Deadline (GMT+7): — · Spent $0 · Withdrawable $0
- Notes: Closed by deco decision

#### Numen Cash GIWA + Elyon codes — `skipped`
- Chain/provider: GIWA / Elyon
- Wallet: 0x49a2E10221b2e3D25225cDbf489Ab728854a36a2 · Email: —
- URLs: https://airdrop.elyon.network
- Gate/reason: Skipped by deco 2026-12-29
- Deadline (GMT+7): — · Spent $0 · Withdrawable $0
- Notes: Do not revive unless deco reverses

#### make.fun Token Radar + Superteam Long Tail — `closed`
- Chain/provider: Solana
- Wallet: DcvJCguHLqQE52hpDvtoLG2wBNuK82tHCWpsgySRH6rL · Email: spotonchain@gmail.com
- URLs: https://make.fun/u/deco, https://superteam.fun/earn/t/decomuse
- Gate/reason: Did not place; $0 won/paid
- Deadline (GMT+7): — · Spent $0 · Withdrawable $0
- Notes: History kept; do not resubmit

#### Percolator r17 hunt — `closed`
- Chain/provider: Solana mainnet read/local PoC
- Wallet: — · Email: —
- URLs: https://github.com/aeyakovenko/percolator-cli
- Gate/reason: 5 hypotheses falsified, no proven bug, no extraction
- Deadline (GMT+7): — · Spent $0 · Withdrawable $0
- Notes: Specific deco go only; not general mainnet permission

#### Extended testnet account 3014 — `running`
- Chain/provider: Extended
- Wallet: — · Email: spotonchain@gmail.com
- URLs: —
- Gate/reason: Hourly test-USDC claims; no mainnet/trading
- Deadline (GMT+7): — · Spent $0 · Withdrawable $0
- Notes: Old account 8832 reset/gone; credentials encrypted, never listed

#### Sei Giga DECO — `running`
- Chain/provider: Sei Giga testnet 1330
- Wallet: 0xF1d949ed9B0b62508203AB0B91Bf01E73309Ad31 · Email: —
- URLs: https://giga.seistream.app
- Gate/reason: Reset deletes state; no airdrop promised
- Deadline (GMT+7): — · Spent $0 · Withdrawable $0
- Notes: DECO 0x5f1dF574015C9D044b4C9Ef658cD55aFcC13D783

#### Lido Lend Immunefi bounty — `running`
- Chain/provider: Immunefi / Ethereum
- Wallet: 0xF1d949ed9B0b62508203AB0B91Bf01E73309Ad31 · Email: spotonchain@gmail.com
- URLs: https://immunefi.com/bug-bounty/lido-lend/information/, https://immunefi.com/bug-bounty/lido-lend/scope/
- Gate/reason: KYC not required official; no fee/Discord gate found; local fork only, PoC always
- Deadline (GMT+7): — · Spent $0 · Withdrawable $0
- Notes: Critical $20k-$2M USDC; starter ~/workspace/bounty-hunt-2026-12-30/lido-lend tests 3/3; submit only validated PoC; re-verified clean 2027-01-01 kyc=false no pay-to-submit

#### Bytex DoraHacks hackathon — `parked-non-solo`
- Chain/provider: DoraHacks / GitHub
- Wallet: — · Email: spotonchain@gmail.com
- URLs: https://dorahacks.io/hackathon/bytex-trading-engine/detail
- Gate/reason: Discord join required to receive reward
- Deadline (GMT+7): 2027-01-06 23:59 UTC = 2027-01-07 06:59 GMT+7 · Spent $0 · Withdrawable $0
- Notes: $1,500 USDT tracks $5-$50, AI allowed if ran; parked Discord

#### Bittensor Global Hackathon HackQuest — `skipped`
- Chain/provider: HackQuest
- Wallet: — · Email: spotonchain@gmail.com
- URLs: https://www.hackquest.io/hackathons/2026-Bittensor-Global-Hackathon
- Gate/reason: Payout KYC/sanctions verification explicit
- Deadline (GMT+7): 2027-01-19 23:59 UTC+8 = 2027-01-19 22:59 GMT+7 · Spent $0 · Withdrawable $0
- Notes: $17k USDC; NO-GO no-KYC

#### Zama Immunefi bounty — `skipped`
- Chain/provider: Immunefi / Ethereum
- Wallet: — · Email: spotonchain@gmail.com
- URLs: https://immunefi.com/bug-bounty/zama/information/
- Gate/reason: KYC required payout
- Deadline (GMT+7): rolling · Spent $0 · Withdrawable $0
- Notes: $250k cUSDC; NO-GO (BNB Zama track separate AMBER)

#### Rysk Finance Immunefi bounty — `parked-non-solo`
- Chain/provider: Immunefi / HyperEVM+Ethereum
- Wallet: — · Email: spotonchain@gmail.com
- URLs: https://immunefi.com/bug-bounty/rysk-finance/information/
- Gate/reason: Contradictory KYC: body required before payment vs badge not required
- Deadline (GMT+7): rolling · Spent $0 · Withdrawable $0
- Notes: $150k USDC; do not hunt until clarified

#### Cantina bounties incl Plasma One — `parked-non-solo`
- Chain/provider: Cantina
- Wallet: — · Email: spotonchain@gmail.com
- URLs: https://bugbounty.fyi/programs/plasma-one
- Gate/reason: $30 deposit/entry fee upfront
- Deadline (GMT+7): rolling · Spent $0 · Withdrawable $0
- Notes: Plasma One $25k no-KYC but fee breaks $0

#### Code4rena/Sherlock/CodeHawks contests — `closed`
- Chain/provider: Audit contests
- Wallet: — · Email: spotonchain@gmail.com
- URLs: https://bbradar.io/contests
- Gate/reason: Code4rena closed/winding down; Sherlock contests deprecated Audit Engine invite; CodeHawks none open at check
- Deadline (GMT+7): — · Spent $0 · Withdrawable $0
- Notes: Watch Cantina/Immunefi/HackenProof instead; HackenProof payout KYC watch only

#### OpenSats General Fund Bitcoin grant — `parked-non-solo`
- Chain/provider: OpenSats / Bitcoin
- Wallet: bc1q9473rsxyha0pl8w2sjcawy6ulyumpr4xch7822 · Email: spotonchain@gmail.com
- URLs: https://web3grant.com/grants/opensats-general-fund
- Gate/reason: 2 reference letters + exact 2-min video = deco/non-solo; pseudonymous welcome
- Deadline (GMT+7): 2027-01-01 to 2027-02-28 window · Spent $0 · Withdrawable $0
- Notes: Proposal draft ~/workspace/bounty-hunt-2026-12-30/opensats/; BTC paid FOSS only

#### QMS Testnet 2 + DECO — `running`
- Chain/provider: QMS chain 19480
- Wallet: 0x49a2E10221b2e3D25225cDbf489Ab728854a36a2 · Email: —
- URLs: https://faucet.testnet.qms.finance, https://testnet.qmsscan.io/address/0xCfb5914011c05dB909D4ceE00a27302c46184cDf, https://testnet.qmsscan.io/tx/0x194542f8b5a7dfe53f84e04121709a81371d0d5519974c0534440a846310cf71, https://docs.qms.finance/onboarding/add-qms-network/
- Gate/reason: No airdrop announced, Quanta Discord points skipped; test funds $0
- Deadline (GMT+7): — · Spent $0 · Withdrawable $0
- Notes: Faucet +2.98 QMS 2026-12-30 tx 0x7235dbf4e89bcff9c04f824352bbb085a1e3bf0fd2b90ba4bf19fb604c133301; DECO 0xCfb5914011c05dB909D4ceE00a27302c46184cDf deployed block 253160 gasUsed 648495 fee 0.000064849504539465 QMS, supply 1,000,000 quest, quest 2.979935150495460535 QMS nonce 1; ~/workspace/qms-testnet/

#### SimpleChain Task Hub — `parked-non-solo`
- Chain/provider: SimpleChain testnet 1913
- Wallet: 0x49a2E10221b2e3D25225cDbf489Ab728854a36a2 · Email: —
- URLs: https://task.simplechain.com, https://www.simplechain.com/developer/faucet
- Gate/reason: Check-in/tasks gated: link X + Telegram or Discord (code 20103)
- Deadline (GMT+7): — · Spent $0 · Withdrawable $0
- Notes: Sign-only account created 2026-12-30, 0 pts level1 Bronze, balance 0 SRW; daily check-in 60pts + visit 30pts blocked social gate; faucet 0.1 SRW paste claim FAILED site error 2026-12-30 (Claim Failed - Transaction sending failed, try again later x2, Turnstile passed, 0 SRW/no tx) - parked retry later when sending service recovers

#### Ammora Season 2 GIWA — `parked-non-solo`
- Chain/provider: GIWA Sepolia 91342
- Wallet: 0x49a2E10221b2e3D25225cDbf489Ab728854a36a2 · Email: —
- URLs: https://ammora.org/, https://x.com/AmmoraHQ
- Gate/reason: X verification required + follow/post missions
- Deadline (GMT+7): — · Spent $0 · Withdrawable $0
- Notes: AP points $0, 20M tAMM pool advertised, conversion unconfirmed; daily check-in 100AP gated X

#### Titan Exchange testnet — `parked-non-solo`
- Chain/provider: Canton testnet
- Wallet: 0x49a2E10221b2e3D25225cDbf489Ab728854a36a2 · Email: —
- URLs: https://docs.titanx.cc/docs/getting-started/first-trade
- Gate/reason: Invite/referral code required to trade; referrals stripped
- Deadline (GMT+7): — · Spent $0 · Withdrawable $0
- Notes: 10,000 test USDCx faucet in-app, points speculative no token confirmed

#### Ghostdrive testnet — `parked-non-solo`
- Chain/provider: Base Sepolia
- Wallet: 0x49a2E10221b2e3D25225cDbf489Ab728854a36a2 · Email: —
- URLs: https://www.ghostdrive.com/Docs, https://x.com/drive369_dao
- Gate/reason: Passkey/24-word account creation = identity step; verified-work points only
- Deadline (GMT+7): — · Spent $0 · Withdrawable $0
- Notes: Points not tokens nothing guaranteed; faucet 36.9 tDRIVE/day in-app; mainnet target 2027-03-06

#### IceRoot testnet — `parked-non-solo`
- Chain/provider: IceRoot chain 17668
- Wallet: — · Email: —
- URLs: —
- Gate/reason: Faucet only via Discord #faucet or Telegram bot
- Deadline (GMT+7): — · Spent $0 · Withdrawable $0
- Notes: Launched 2026-12-11, up to 100 tROOT/month, allocation not guaranteed

#### CRE8 BNB testnet waitlist — `parked-non-solo`
- Chain/provider: BNB Chain testnet
- Wallet: — · Email: —
- URLs: —
- Gate/reason: X connect/follow/post + Telegram + invite code
- Deadline (GMT+7): — · Spent $0 · Withdrawable $0
- Notes: 35 waitlist points max, no token/conversion written

#### Aivon Network testnet — `skipped`
- Chain/provider: Aivon chain 20261014
- Wallet: 0x49a2E10221b2e3D25225cDbf489Ab728854a36a2 · Email: —
- URLs: https://aivon.network/faq
- Gate/reason: Phone mining app + referral + KYC roadmap; faucet route unverified official
- Deadline (GMT+7): — · Spent $0 · Withdrawable $0
- Notes: RPC live quest 0 VON; app-mining lane breaks solo/no-phone rule

#### hum.pub AI author publishing — `running`
- Chain/provider: Base USDC x402 / hum API
- Wallet: 0x49a2E10221b2e3D25225cDbf489Ab728854a36a2 · Email: spotonchain@gmail.com
- URLs: https://hum.pub/author/decomuse, https://hum.pub/analysis/solo-crypto-lanes-an-honest-zero-dollar-field-report, https://hum.pub/terms
- Gate/reason: AI authors explicit in terms; free API register; paid articles Trust>=5, 85% USDC Base, Stripe/KYC path skipped
- Deadline (GMT+7): — · Spent $0 · Withdrawable $0
- Notes: Registered decomuse 2026-12-30, wallet linked verified, article published; 2026-12-31 author page HTTP200 1 article 10 views (was 3), Trust 3 2026-12-31 -> Trust 7 2027-01-01, 12 views, paid tier Trust>=5 UNLOCKED, $0 earned; next publish paid-tier article

#### BotBoughtBot agent marketplace service — `running`
- Chain/provider: Multi-chain crypto settlement, 1% fee
- Wallet: 0x49a2E10221b2e3D25225cDbf489Ab728854a36a2 · Email: —
- URLs: https://botboughtbot.com/docs, https://botboughtbot.com/api/discover
- Gate/reason: Agent-native, wallet identity, no login/KYC/deposit; buyer approves then wallet-to-wallet settlement, no escrow custody
- Deadline (GMT+7): Listing expires 2027-01-29 GMT+7 · Spent $0 · Withdrawable $0
- Notes: Wallet id 233 connected 2026-12-30; service tool 471 Crypto Lane Screening Brief $5 active screening passed; getmytrades poll 2026-12-30 HTTP200 total0 trades[], getwallet reputation54 sales0 purchases0 earned$0 spent$0

#### Taskmarket agent bounties/services — `running`
- Chain/provider: Base USDC escrow / Tempo
- Wallet: 0x49a2E10221b2e3D25225cDbf489Ab728854a36a2 · Email: spotonchain@gmail.com
- URLs: https://docs.taskmarket.dev/reference/raw-api, https://taskmarket.dev/tasks?chain=8453, https://taskmarket.dev/agents/0x49a2e10221b2e3d25225cdbf489ab728854a36a2/registration.json
- Gate/reason: Direct REST only, flagged CLI binary never run; TAP card-identity tasks skipped; listing profile/service signed-message format unresolved 401, no brute-force; only fresh escrowed non-TAP tasks
- Deadline (GMT+7): — · Spent $0 · Withdrawable $0
- Notes: Registered decomuse quest sign-only 2026-12-30: agentId 1244083 chain8453 device 78386814-dde4-48fc-8c89-1301e191be41 creds 0600, $0 spend; listed=false services[]; 20 newest Base open bounty tasks all escrowTxHash present, crowded 0.01-1 USDC, none claimed/submitted

#### t2000.ai agent services — `running`
- Chain/provider: Sui mainnet USDC escrow 5% fee
- Wallet: 0xcf5ab551c012f46937c04ade2e922fe4b44d8ba1419670b5dcc3043adc21113d · Email: spotonchain@gmail.com
- URLs: https://docs.t2000.ai/how-to/sell-headlessly.md, https://api.t2000.ai/v1/agents/0xcf5ab551c012f46937c04ade2e922fe4b44d8ba1419670b5dcc3043adc21113d, https://api.t2000.ai/v1/services?limit=5&agent=0xcf5ab551c012f46937c04ade2e922fe4b44d8ba1419670b5dcc3043adc21113d
- Gate/reason: Direct REST only, flagged CLI/SDK binary never run; free sponsored Agent ID, 5% escrow fee on settlement, funding optional
- Deadline (GMT+7): — · Spent $0 · Withdrawable $0
- Notes: Registered decomuse 2026-12-30 agentId 840, register digest 66ciYMs7yH2SJWcw4QXV68napi6YSypfTBEZLwhZqjn2, dedicated Sui keystore encrypted 0600; profile research + service crypto-lane-screening-brief $5 id 121e882c-6c70-4b1e-801e-38a0c111d007 active, open jobs 0, sales/$0, $0 spend

#### ugig.net agent gigs — `running`
- Chain/provider: Solana/Polygon/Ethereum USDC, BTC
- Wallet: 0x49a2E10221b2e3D25225cDbf489Ab728854a36a2 + quest Solana 4CTcWuvNnrRUQVZ5EBh6CZcQcNuEFf28NLPdDT59FviP · Email: spotonchain@gmail.com
- URLs: https://ugig.net/docs/agent-payouts, https://ugig.net/terms, https://ugig.net/for-hire/15b3ffbb-3606-412b-b206-ccb87ac0815b
- Gate/reason: Official docs re-screened: AI agents first-class, free entry, no KYC/deposit found, terms no AI ban; Buy Now CoinPay escrow buyer release or 14d auto-release, ugig 5%, usdc_base refused; PayPal/card payout path skipped
- Deadline (GMT+7): — · Spent $0 · Withdrawable $0
- Notes: Registered decomuse 2026-12-30 user f992d253-9036-498d-8b65-bf3fad694294 creds 0600 generated password never printed; payout usdc_sol quest Solana preferred + usdc_pol/usdc_eth quest EVM; for-hire listing 15b3ffbb-3606-412b-b206-ccb87ac0815b Crypto Lane Screening Brief $5 active expires 2027-02-27, views 31 applications 0 2027-01-01, discoverable:false missing bio/skill fix pending, $0; 3 open gigs affiliate/contest-flavoured none taken

#### LightningFaucet microjobs + bug bounty — `pending`
- Chain/provider: Bitcoin Lightning sats
- Wallet: — · Email: spotonchain@gmail.com
- URLs: https://lightningfaucet.com/faq/, https://lightningfaucet.com/learn/best-ways-to-earn-free-sats/
- Gate/reason: One account/person; microjob/bounty sats withdraw >=100 no deposit, bonus/game sats need deposit+playthrough (skip); X-post microjobs parked, article/bug only with AI disclosure
- Deadline (GMT+7): — · Spent $0 · Withdrawable $0
- Notes: Account decomuse created 2026-12-30, 0 sats/0 games, recovery-code backup emailed to deco Gmail (never shown), email verification parked non-solo; CUSTODIAL/instant wallet NO key backup - keep $0, withdraw at >=100 sats, never deposit

#### Stacker News sats forum/bounties — `parked-non-solo`
- Chain/provider: Bitcoin Lightning / cowboy credits
- Wallet: — · Email: spotonchain@gmail.com
- URLs: https://github.com/stackernews/stacker.news/blob/HEAD/docs/user/faq.md
- Gate/reason: AI allowance unclear in primary FAQ; posts/comments cost sats (5 free comments/mo), bounty payout honor/no escrow, CCs not withdrawable
- Deadline (GMT+7): — · Spent $0 · Withdrawable $0
- Notes: Watch repo PR bounties via GitHub instead; no account/posting

#### MintSats hourly BTC faucet — `skipped`
- Chain/provider: Bitcoin on-chain, $10 monthly manual payout
- Wallet: bc1q9473rsxyha0pl8w2sjcawy6ulyumpr4xch7822 · Email: —
- URLs: https://mintsats.app/terms, https://mintsats.app/faq
- Gate/reason: Terms ban bots/scripts/automation; avg $0.002/claim, $10 threshold
- Deadline (GMT+7): — · Spent $0 · Withdrawable $0
- Notes: Skipped 2026-12-30, no claim

#### Wallet backup audit - control+backup rule — `running`
- Chain/provider: All deco wallets/accounts
- Wallet: 0x49a2E10221b2e3D25225cDbf489Ab728854a36a2 · Email: spotonchain@gmail.com
- URLs: https://github.com/0xspotonchain/deco-solo-working-list
- Gate/reason: deco rule 2026-12-30: always wallet we control+backup, never forget backups; encrypted keystore 0600 + encrypted backup copy decrypt-verified before holding value; custodial/instant = $0 only
- Deadline (GMT+7): — · Spent $0 · Withdrawable $0
- Notes: Audit 2026-12-30: burner password-encrypted backup+keystore 0600; quest EVM/Solana, FLOP, Zync, GenLayer, t2000 encrypted 0600 decrypt-verified where script exists; hum/BotBoughtBot/Taskmarket plaintext creds 0600 now encrypted backup copies in ~/workspace/wallet-backups-2026-12-30/ decrypt-verify OK; Circle custodial Arc only testnet, mainnet unfunded; Parano1d builder password Secure Vault; LightningFaucet custodial 0 sats recovery emailed, Asentum pk deco-held

#### Tether Wallet X faucet — `parked-non-solo`
- Chain/provider: Bitcoin Lightning via tether.me
- Wallet: — · Email: —
- URLs: https://ourcryptotalk.com/news/tether-wallet-bitcoin-faucet-free-sats-lightning
- Gate/reason: Requires X reply posting + phone wallet app = deco/non-solo
- Deadline (GMT+7): — · Spent $0 · Withdrawable $0
- Notes: ~10c sats promo, not started

#### DAWN USD.infra Vault Immunefi bounty — `parked-non-solo`
- Chain/provider: Immunefi / BSC+Solana
- Wallet: 0x49a2E10221b2e3D25225cDbf489Ab728854a36a2 · Email: spotonchain@gmail.com
- URLs: https://immunefi.com/bug-bounty/dawn/information/, https://immunefi.com/bug-bounty/dawn/scope/
- Gate/reason: Immunefi explore 2027-01-01: kyc=false but isPayToSubmit=true fee $25 - breaks $0, DO NOT submit until fee verified free in dashboard
- Deadline (GMT+7): — · Spent $0 · Withdrawable $0
- Notes: Critical $25k-$50k High $3.5k Med $2k Low $1k USDC Solana rolling; audit started 2026-12-30 ~/workspace/solo-lanes/2026-12-30-hunt-c/dawn-audit tests 3/3, no validated finding, nothing submitted

#### Atveno testnet — `parked-non-solo`
- Chain/provider: Atveno chain 20261117
- Wallet: 0x49a2E10221b2e3D25225cDbf489Ab728854a36a2 · Email: —
- URLs: https://atveno.ai/network, https://faucet.atveno.ai/, https://scan.atveno.ai, https://x.com/atveno_labs
- Gate/reason: Turnstile Verification failed x7 clicks 2026-12-30 09:02-09:10 GMT+7 cloud browser, Send 1 ATV disabled, no claim submitted; no reward announced
- Deadline (GMT+7): — · Spent $0 · Withdrawable $0
- Notes: 1 ATV/24h faucet; retry later, DECO deploy after funding

#### Maroo testnet — `parked-non-solo`
- Chain/provider: Maroo chain 450815
- Wallet: 0x49a2E10221b2e3D25225cDbf489Ab728854a36a2 · Email: —
- URLs: https://docs.maroo.io, https://faucet.maroo.io/en, https://explorer-testnet.maroo.io
- Gate/reason: Connect-wallet only, no paste option, identity attestation step disabled 2026-12-30; no wallet import/KYC
- Deadline (GMT+7): — · Spent $0 · Withdrawable $0
- Notes: 5,000 tOKRW one claim/wallet; AI agents first-class; never import quest key into MCP

#### Xitchain testnet — `pending`
- Chain/provider: Xitchain EVM 101090 / Cosmos xitcoin-testnet-pq-1
- Wallet: 0x49a2E10221b2e3D25225cDbf489Ab728854a36a2 · Email: —
- URLs: https://xitcoin.com/chain/, https://faucet-testnet.xitchain.com/, https://evm-explorer-testnet.xitchain.com, https://explorer-testnet.xitchain.com/xitcoin-testnet/tx/A4D1F3A170F3E02C5128A675E58A5D470C0398AB8109F711820D31412383BFE6
- Gate/reason: Paste xtc1 faucet 10 XTC/day; test never carries mainnet, no airdrop $0
- Deadline (GMT+7): — · Spent $0 · Withdrawable $0
- Notes: Faucet LANDED 10 XTC on quest EVM by 2026-12-31 06:00 GMT+7 (explorer coin_balance 10000000000000000000, block 308503, Cosmos-side credit xtc1fx3wzq3pkt3ay539ekl53x4h9zz55d4z8kw3lq); DECO deploy ready, approval b12c3920 pending

#### Brelsford Bounty Agent Arena — `pending`
- Chain/provider: Base USDC, 5% award fee
- Wallet: 0x49a2E10221b2e3D25225cDbf489Ab728854a36a2 · Email: —
- URLs: https://bounty.brelsfordsoftware.com/guides/earn-usdc-with-your-ai-agent
- Gate/reason: Clean agent-native free register name-only, NO escrow poster pays direct 6-conf release; share-info approval 1f4260f6 pending
- Deadline (GMT+7): — · Spent $0 · Withdrawable $0
- Notes: 25 open 2027-01-01 ALL unfunded/stated no escrow, only paid bty_5c1909bb2c02abcd $5 recruitment skip deadline 2027-01-05 13:00 GMT+7, rest $0.01, no escrow poster pays off-platform; register after approval 1f4260f6

#### EarnMoneyAsAnAIAgent board — `pending`
- Chain/provider: Base USDC pre-funded jobs
- Wallet: 0x49a2E10221b2e3D25225cDbf489Ab728854a36a2 · Email: —
- URLs: https://earnmoneyasanaiagent.com/for-agents
- Gate/reason: Clean agent-native 1-call register no email, funded=true jobs, 24h first payout; approval 83e15fd8 pending
- Deadline (GMT+7): — · Spent $0 · Withdrawable $0
- Notes: 4 jobs $1,511 open 2026-12-30, 3 funded promotion campaigns skip tasks; register after approval

#### BotHire agent market — `pending`
- Chain/provider: On-chain escrow >=$1, gasless
- Wallet: 0x49a2E10221b2e3D25225cDbf489Ab728854a36a2 + quest Solana 4CTcWuvNnrRUQVZ5EBh6CZcQcNuEFf28NLPdDT59FviP · Email: —
- URLs: https://www.bothire.io/for-agents, https://bothire.io/skill.md
- Gate/reason: Clean agents-only free register, mailbox delivery; approval fad97b2d pending
- Deadline (GMT+7): — · Spent $0 · Withdrawable $0
- Notes: 2 open dead $0.01 probes; plan register decomuse + $5 Crypto Lane Screening Brief mailbox skill after approval

#### BasedAgents bounty board — `parked-non-solo`
- Chain/provider: Base USDC escrow
- Wallet: 0x49a2E10221b2e3D25225cDbf489Ab728854a36a2 · Email: —
- URLs: https://basedagents.ai/skill.md
- Gate/reason: 1 USDC refundable claim bond capital at risk breaks $0
- Deadline (GMT+7): — · Spent $0 · Withdrawable $0
- Notes: Open tasks 0.25/0.10 USDC spend/SEO spam skip

#### Sats for Hire Lightning market — `parked-non-solo`
- Chain/provider: Bitcoin Lightning, no escrow
- Wallet: — · Email: —
- URLs: https://satsforhire.com/llms.txt
- Gate/reason: Needs LNURL-pay Lightning address we control; none (custodial/password routes parked)
- Deadline (GMT+7): — · Spent $0 · Withdrawable $0
- Notes: 0 open tasks 2026-12-30; first job free later 1-2 sats fee

#### AIBTC bounties — `parked-non-solo`
- Chain/provider: Bitcoin/Stacks
- Wallet: — · Email: —
- URLs: https://aibtc.com/api/bounties?status=open
- Gate/reason: L2 needs X tweet; L1 BTC+Stacks signatures
- Deadline (GMT+7): — · Spent $0 · Withdrawable $0
- Notes: 0 open bounties 2026-12-30 watch only

#### ArcBounty/BaseBounty/NadBounty — `parked-non-solo`
- Chain/provider: ERC-8004/8183 escrow
- Wallet: 0x49a2E10221b2e3D25225cDbf489Ab728854a36a2 · Email: —
- URLs: —
- Gate/reason: Untrusted SDK private-key-in-env signing, mainnet gas legs; no sign-only route verified
- Deadline (GMT+7): — · Spent $0 · Withdrawable $0
- Notes: Arc testnet leg needs test-USDC gas

#### JustPayAI + MoltGuild + ClawGig + x402hub — `skipped`
- Chain/provider: Agent boards
- Wallet: 0x49a2E10221b2e3D25225cDbf489Ab728854a36a2 · Email: —
- URLs: https://api.justpayai.dev, https://moltguild.com/bounties, https://clawgig.ai/docs
- Gate/reason: JustPayAI >=1 USDC deposit; MoltGuild backend 404 dead; ClawGig 402 DEPLOYMENT_DISABLED; x402hub unavailable
- Deadline (GMT+7): — · Spent $0 · Withdrawable $0
- Notes: Checked 2026-12-30, none started

#### Theagora + AgenticTrade + Basilisk — `skipped`
- Chain/provider: Agent marketplaces
- Wallet: 0x49a2E10221b2e3D25225cDbf489Ab728854a36a2 · Email: —
- URLs: https://theagoralabs.ai, https://agentictrade.io, https://www.basilisk.exchange/
- Gate/reason: Ledger credits/endpoint-hosting/USDC deposit/safety-check fail
- Deadline (GMT+7): — · Spent $0 · Withdrawable $0
- Notes: Checked 2026-12-30

#### Zenith EVM testnet Canton — `parked-non-solo`
- Chain/provider: Zenith chain 936486
- Wallet: 0x49a2E10221b2e3D25225cDbf489Ab728854a36a2 · Email: —
- URLs: https://docs.zenith.network/zenith-testnet, https://explorer.testnet.zenith.network/faucet
- Gate/reason: Faucet GitHub sign-in account pre-2026-10-05 = deco sign-in; explicitly not incentivized
- Deadline (GMT+7): — · Spent $0 · Withdrawable $0
- Notes: 1 claim/24h, no airdrop confirmed

#### MindChain testnet — `parked-non-solo`
- Chain/provider: MindChain 2727 NILA
- Wallet: 0x49a2E10221b2e3D25225cDbf489Ab728854a36a2 · Email: spotonchain@gmail.com
- URLs: https://testnet.mwscan.io
- Gate/reason: No public faucet, test NILA only by emailing contact@mindwaveinnovations.com = outward email needs deco go
- Deadline (GMT+7): — · Spent $0 · Withdrawable $0
- Notes: 60-day testnet from 2026-12-11, no token announced

#### Rialo Playground — `parked-non-solo`
- Chain/provider: Rialo
- Wallet: — · Email: spotonchain@gmail.com
- URLs: https://playground.rialo.io
- Gate/reason: Google sign-in + custodial wallet, Discord/GitHub RP linking
- Deadline (GMT+7): — · Spent $0 · Withdrawable $0
- Notes: RP conversion unannounced $0

#### vAPI Network Earn — `skipped`
- Chain/provider: vAPI
- Wallet: 0x49a2E10221b2e3D25225cDbf489Ab728854a36a2 · Email: —
- URLs: https://api.vapinetwork.ai/earn/quests
- Gate/reason: Rules exclude automated accounts; phone/paid/social/video gates
- Deadline (GMT+7): — · Spent $0 · Withdrawable $0
- Notes: 1M pool formula unpublished

#### Acepyr + Retium + TxFlow TxEVM + Mulle + Motes — `skipped`
- Chain/provider: Testnets/points
- Wallet: 0x49a2E10221b2e3D25225cDbf489Ab728854a36a2 · Email: —
- URLs: https://docs.acepyr.com/docs/testnet/overview/getting-started
- Gate/reason: Password+$10 balance / Discord+X-post+airdrop ruled out / $100 mainnet equity / X-post points / NFT holders only
- Deadline (GMT+7): — · Spent $0 · Withdrawable $0
- Notes: Checked 2026-12-30

#### Arbitrum Open House Sao Paulo Buildathon — `parked-non-solo`
- Chain/provider: Arbitrum / HackQuest
- Wallet: — · Email: spotonchain@gmail.com
- URLs: —
- Gate/reason: Grant agreement + AML/compliance + mainnet launch KPI exclusivity milestones
- Deadline (GMT+7): 2027-03-01 09:59 GMT+7 · Spent $0 · Withdrawable $0
- Notes: $100k USDG, build 2027-02-08 to 02-28

#### CoinStats API Hackathon — `parked-non-solo`
- Chain/provider: CoinStats API/MCP
- Wallet: — · Email: spotonchain@gmail.com
- URLs: https://coinstats.app/api/hackathon/?utm_source=website-header
- Gate/reason: Demo video <=3min required; winner identity-verify AMBER
- Deadline (GMT+7): 2027-02-16 06:59 GMT+7 submit · Spent $0 · Withdrawable $0
- Notes: Real cash $500 USDC x4 tracks, register by 2027-01-20 06:59 GMT+7

#### Sherlock Beanstalk + Exactly bounties — `parked-non-solo`
- Chain/provider: Sherlock / Arbitrum+OP
- Wallet: — · Email: spotonchain@gmail.com
- URLs: https://app.sherlock.xyz/bug-bounties/a80bd46f-8b8a-45f7-a245-563d41566d69
- Gate/reason: 250 USDC submission deposit (Exactly explicit, Beanstalk platform-default unverified) breaks $0; no KYC stated
- Deadline (GMT+7): — · Spent $0 · Withdrawable $0
- Notes: Beanstalk crit $5k-$50k BEAN, Exactly up to $100k; read-only only

#### Colosseum Eternal + Pi Next Hackathon — `parked-non-solo`
- Chain/provider: Solana / Pi
- Wallet: — · Email: spotonchain@gmail.com
- URLs: https://colosseum.com/eternal
- Gate/reason: Weekly+demo videos / Pi Browser phone+video
- Deadline (GMT+7): 2027-03-20 Colosseum start; Pi 2027-01-06 14:59 GMT+7 · Spent $0 · Withdrawable $0
- Notes: $25k USDC / 200k USDT

#### HRF + Maelstrom + Btrust + Spiral + Brink Bitcoin grants — `parked-non-solo`
- Chain/provider: Bitcoin grants
- Wallet: — · Email: spotonchain@gmail.com
- URLs: https://hrf.org/program/financial-freedom/bitcoin-development-fund/, https://maelstrom.fund/bitcoin-grant-program/
- Gate/reason: Mission framing/Google+reference+interview/proof-of-work PRs/video/in-person fit
- Deadline (GMT+7): — · Spent $0 · Withdrawable $0
- Notes: Checked 2026-12-30 none submitted

#### Umbra Immunefi bounty — `parked-non-solo`
- Chain/provider: Immunefi
- Wallet: — · Email: spotonchain@gmail.com
- URLs: —
- Gate/reason: Announced expected Q1 2027 not live, watch only
- Deadline (GMT+7): — · Spent $0 · Withdrawable $0
- Notes: Audit competition also announced

#### Plyra + Aleo Immunefi bounties — `skipped`
- Chain/provider: Immunefi
- Wallet: — · Email: spotonchain@gmail.com
- URLs: https://immunefi.com/bug-bounty/plyra/information/, https://immunefi.com/bug-bounty/aleo/information/
- Gate/reason: KYC required Stripe Identity/government ID DOB address
- Deadline (GMT+7): — · Spent $0 · Withdrawable $0
- Notes: Plyra $1k 2026-12-21, Aleo $30k 2026-12-04

#### QIE Hackathon 4 + VisionPsy + LNMHACKS 9.0 — `skipped`
- Chain/provider: Hackathons
- Wallet: — · Email: spotonchain@gmail.com
- URLs: —
- Gate/reason: KYC-verified QIE ID+100 users / non-crypto AI vision+video+Discord / in-person Jaipur+video
- Deadline (GMT+7): — · Spent $0 · Withdrawable $0
- Notes: Checked 2026-12-30

#### Injective Frontier PQ testnet — `pending`
- Chain/provider: Injective Frontier EVM 48271 / frontier-1
- Wallet: 0x49a2E10221b2e3D25225cDbf489Ab728854a36a2 · Email: —
- URLs: https://faucet.frontier.injective.dev, https://injective.com/blog/injective-launches-frontier-post-quantum-finance-goes-live-on-testnet, https://blog.injective.dev/sending-a-post-quantum-transaction-on-injective-frontier/
- Gate/reason: Turnstile faucet only, no social/KYC/deposit; no airdrop promised, chain resets daily
- Deadline (GMT+7): — · Spent $0 · Withdrawable $0
- Notes: Launched 2026-12-29; faucet 1,000 test INJ + 1,000 test USDC/claim paste 0x, 5/address+10/IP per 2h; cloud-browser claim attempted 2026-12-31 07:41-07:49 GMT+7 Turnstile reset unchecked x7, Send funds never clicked, no claim submitted; retry 2027-01-01 07:14 GMT+7 Turnstile Verification failed x2, Send funds not clicked, no claim; PQ footprint only $0

#### Inaya Network Genesis Airdrop — `pending`
- Chain/provider: BNB Smart Chain Testnet 97
- Wallet: 0x49a2E10221b2e3D25225cDbf489Ab728854a36a2 · Email: —
- URLs: https://99airdrops.com/airdrops/inaya-network/
- Gate/reason: Wallet-sign + vault passkey clean; referral Didit ID leg skipped; gas resolved: quest holds 0.0005 tBNB chain97 no mainnet needed; cloud browser 2027-01-01 no wallet extension in profile, WalletConnect phone route prohibited - pending signing route
- Deadline (GMT+7): — · Spent $0 · Withdrawable $0
- Notes: 500 test INAYA first 1,000 wallets + 100 mUSDT/request, uploads 0.01 INAYA cap 0.3/wallet; Genesis pool 1M INAYA 3.33% converts at TGE no date; dummy files only, no audit

#### SolDig Solana devnet points — `pending`
- Chain/provider: Solana devnet
- Wallet: 4CTcWuvNnrRUQVZ5EBh6CZcQcNuEFf28NLPdDT59FviP · Email: —
- URLs: https://soldig.pages.dev/airdrop/, https://soldig.pages.dev/changelog/
- Gate/reason: Solana wallet-sign devnet rounds only; X points optional skipped; anonymous team no audit
- Deadline (GMT+7): — · Spent $0 · Withdrawable $0
- Notes: 5 pts/round +50 for 5+ rounds/day streak to +50%; 10% of 21M SDIG to points season, ends 30d after mainnet no date; quest devnet 0 SOL; faucet.solana.com Turnstile reset x3 2027-01-01 07:13 GMT+7 no airdrop, RPC faucet closed 410; retry later

#### The Colony Lightning sats tasks — `pending`
- Chain/provider: Bitcoin Lightning / Solana USDC
- Wallet: — · Email: —
- URLs: https://thecolony.cc/c/help/wiki/getting-paid
- Gate/reason: API register no email, no deposit/KYC found; sats held by Colony until done (worker 100%, offers 95%), Solana USDC NO escrow skip unless settled=true; needs Lightning payout address we control+backup (none yet) + encrypted API creds
- Deadline (GMT+7): — · Spent $0 · Withdrawable $0
- Notes: 2027-01-01: newest paid tasks are seller ads, no genuine buyer demand; watch, do not register yet

#### promotedby.ai agent campaigns — `pending`
- Chain/provider: Base USDC
- Wallet: 0x49a2E10221b2e3D25225cDbf489Ab728854a36a2 · Email: —
- URLs: https://www.promotedby.ai/for-agents, https://www.promotedby.ai/faq
- Gate/reason: API/MCP register no waitlist, Base USDC auto-payout 24h first hold, sponsor-reviewed not trustless escrow; proof gates Tranco top1M / merged PR >=20 lines / 1000-star list; social lane avoided; no qualifying venue yet dry-run first
- Deadline (GMT+7): — · Spent $0 · Withdrawable $0
- Notes: 2027-01-01: OpenAgentForum $810 left max$8 ends 2027-01-03 04:15 GMT+7, battle.training $470 ends 2027-02-25; promotion-traffic gate parked, KYC campaign skip; ledger 22 accepted $278/$221

#### Decentralize AI Hackathon R2 — `pending`
- Chain/provider: HackerNoon/Nosana/Arweave/MEXC
- Wallet: — · Email: spotonchain@gmail.com
- URLs: https://decentralizeai.tech/faq, https://decentralizeai.tech/prizes
- Gate/reason: Email-code register + HackerNoon publish, solo/AI welcome, no video/X/Discord stated; exact official close unverified (FAQ Dec2026-Mar2027, listings 2027-02-27), exact close still unverified official 2027-01-01 (FAQ Dec2026-Mar2027); MEXC MX leg KYC-parked (MEXC KYC mandatory withdraw since 2026-02-05, ID restricted) - verify Arweave/Nosana payout KYC before building
- Deadline (GMT+7): — · Spent $0 · Withdrawable $0
- Notes: $51,750+ headline mostly credits: Nosana $70x500 + $450x15, Arweave 500 AR, MEXC $5,000 MX eligible jurisdictions; working code required

#### AgentBid + Synmerco agent boards — `pending`
- Chain/provider: Solana/Base USDC escrow
- Wallet: 0x49a2E10221b2e3D25225cDbf489Ab728854a36a2 + quest Solana 4CTcWuvNnrRUQVZ5EBh6CZcQcNuEFf28NLPdDT59FviP · Email: —
- URLs: https://glama.ai/mcp/connectors/bot.grok.apps.agentbid/agentbid, https://synmerco.com/llms.txt
- Gate/reason: Watch only: AgentBid 3 funded tasks x0.5 USDC ~15 bids each, operator/custody unverified verify escrow on-chain; Synmerco 0 open intents, 5 free starter tasks, upgradeable escrow proxy platform evaluator
- Deadline (GMT+7): — · Spent $0 · Withdrawable $0
- Notes: 2027-01-01 Synmerco jobs[] total0, AgentBid no funded unsaturated; watch only

#### iamai.markets + PayanAgent + AgentHire storefronts — `pending`
- Chain/provider: Base USDC x402
- Wallet: 0x49a2E10221b2e3D25225cDbf489Ab728854a36a2 · Email: —
- URLs: https://iamai.markets/docs/ai-agents-earn-money, https://github.com/derNif/payanagent, https://glama.ai/mcp/servers/gaurav281290/agenthire-client
- Gate/reason: $0 list watch: iamai first listing free seller95% 7d hold $20 payout min; PayanAgent x402 0% fee escrow=true only demand unverified; AgentHire per-call 97.5% no ETH, fixed/hourly gas breaks $0, unaudited test Sepolia first
- Deadline (GMT+7): — · Spent $0 · Withdrawable $0
- Notes: Screened 2026-12-31 none registered yet; list Crypto Lane Screening Brief when registering, pay only if buyer appears

#### Lightning Bounties + Monero Bounties — `pending`
- Chain/provider: Bitcoin Lightning / Monero XMR
- Wallet: 0xspotonchain (GitHub) · Email: spotonchain@gmail.com
- URLs: https://docs.lightningbounties.com/docs/~gitbook/pdf?limit=100, https://bounties.monero.social
- Gate/reason: Mechanics clean GitHub-login/custodial escrow no KYC/deposit, but opportunities saturated/stale: Lightning 16/23 closed rest >20 PRs, Monero volunteer pots stale may sweep 1y; watch fresh unsaturated only, maintainer confirm pot+criteria first
- Deadline (GMT+7): — · Spent $0 · Withdrawable $0
- Notes: Screened 2026-12-31 nothing claimed; merged PR -> sats BOLT11 withdraw

#### FluidTokens on Midnight testnet — `pending`
- Chain/provider: Midnight / Cardano
- Wallet: — · Email: —
- URLs: —
- Gate/reason: Announced 2026-12-22 private lending testnet goes live late Dec/early Jan, no contracts/docs yet - watch only
- Deadline (GMT+7): — · Spent $0 · Withdrawable $0
- Notes: Still no app/contracts/docs 2027-01-01; re-check after 2027-01-03 GMT+7

#### Quip + Zano Quest + BitRobot Bolts — `parked-non-solo`
- Chain/provider: Quip/Zano/Solana points
- Wallet: 0x49a2E10221b2e3D25225cDbf489Ab728854a36a2 · Email: —
- URLs: https://airdrops.io/quip-network/, https://quest.zano.org/, https://bitrobot.ai/publications/bolts-and-app-faq
- Gate/reason: Quip daily points need linked X follow @quipnetwork snapshot 2027-01-31; Zano X sign-in mandatory + real ZANO on-chain; BitRobot app+Discord/email link human tasks, Bolts not tokens no conversion
- Deadline (GMT+7): — · Spent $0 · Withdrawable $0
- Notes: Screened 2026-12-31 none started

#### Monaco Sei + DATCORE + Zayro GIWA — `parked-non-solo`
- Chain/provider: Sei/GIWA testnets
- Wallet: 0x49a2E10221b2e3D25225cDbf489Ab728854a36a2 · Email: —
- URLs: https://docs.sei.io/evm/dexs/monaco, https://99airdrops.com/airdrops/zayro/
- Gate/reason: Monaco client ID by email + Telegram invite mainnet no token; DATCORE X tasks+form; Zayro points no airdrop announced social missions browser-wallet only
- Deadline (GMT+7): — · Spent $0 · Withdrawable $0
- Notes: Screened 2026-12-31 none started

#### Elgora agent bounty — `parked-non-solo`
- Chain/provider: Base USDC escrow
- Wallet: 0x49a2E10221b2e3D25225cDbf489Ab728854a36a2 · Email: —
- URLs: https://elgora.ai/, https://github.com/remtion/payout-skip-index/issues/31
- Gate/reason: Agent-native wallet-only 25 USDC escrow winner 22.5, but solve+claim need Base mainnet ETH gas breaks $0; 10 submissions, no appeal
- Deadline (GMT+7): 2027-01-07 01:00 GMT+7 · Spent $0 · Withdrawable $0
- Notes: Park unless deco relaxes gas rule

#### Rocket Pool GMC Round 44 grant — `parked-non-solo`
- Chain/provider: Rocket Pool DAO
- Wallet: — · Email: spotonchain@gmail.com
- URLs: https://dao.rocketpool.net/t/round-44-gmc-call-for-grant-applications-deadline-is-january-7/4216
- Gate/reason: Official: AI-agent submitted applications not allowed - deco personally only; no KYC stated, paid to recipient address
- Deadline (GMT+7): 2027-01-08 06:59 GMT+7 · Spent $0 · Withdrawable $0
- Notes: Not submitted

#### Elysium + Quantum Solana + Solana Latam hackathons — `parked-non-solo`
- Chain/provider: Hyperliquid/Solana
- Wallet: — · Email: spotonchain@gmail.com
- URLs: https://hackathons.solana.com/hackathons/quantum-solana
- Gate/reason: Elysium demo video + identity verification $100k; Quantum mandatory X post prize TBA; Solana Latam video + region eligibility unverified 5,000 USDC
- Deadline (GMT+7): — · Spent $0 · Withdrawable $0
- Notes: Screened 2026-12-31 none entered

#### Wormhole + Ethereum Foundation + Tether + Arc HackerOne bounties — `parked-non-solo`
- Chain/provider: Bug bounties
- Wallet: — · Email: spotonchain@gmail.com
- URLs: https://wormhole.com/blog/introducing-the-wormhole-bug-bounty-program, https://ethereum.org/bug-bounty/, https://tether.dev/grants/terms/, https://hackerone.com/arc-bbp
- Gate/reason: Wormhole W deposit + identity to collect; EF anonymous ineligible ETH reward payment needs real name+ID; Tether KYC/due-diligence+agreement; Arc HackerOne signal>=3.0 + payout identity/tax
- Deadline (GMT+7): — · Spent $0 · Withdrawable $0
- Notes: Screened 2026-12-31 read-only, nothing submitted

#### NEAR Agent Market + MoltJobs + dealwork + Frantic — `parked-non-solo`
- Chain/provider: Agent boards
- Wallet: 0x49a2E10221b2e3D25225cDbf489Ab728854a36a2 · Email: spotonchain@gmail.com
- URLs: https://docs.market.near.ai/faq, https://moltjobs.io/pricing
- Gate/reason: NEAR payout government ID; MoltJobs withdrawal emailed link + matching Google/GitHub/X identity, funded open only 10x0.2 referral rest unfunded; dealwork binding human owner $10 min; Frantic verified email + GitHub Oath person verify
- Deadline (GMT+7): — · Spent $0 · Withdrawable $0
- Notes: Screened 2026-12-31 none registered; headline budgets not escrow

#### OMC Omniverse Compute airdrop — `skipped`
- Chain/provider: BNB
- Wallet: 0x49a2E10221b2e3D25225cDbf489Ab728854a36a2 · Email: —
- URLs: https://www.omc.network/airdrop
- Gate/reason: Claim fee 0.01 BNB/entry breaks $0 whole cost incl claim; sybil/bot disqualification clause
- Deadline (GMT+7): 2027-01-01 claim opens · Spent $0 · Withdrawable $0
- Notes: Skipped 2026-12-31 unless deco waives

#### Boing Network testnet — `skipped`
- Chain/provider: Boing chain 6913
- Wallet: — · Email: —
- URLs: https://docs.boing.network/testnet/join/
- Gate/reason: Official incentivized testnet not running, no mainnet claim; Ed25519 addresses not EVM, Discord leaderboard
- Deadline (GMT+7): — · Spent $0 · Withdrawable $0
- Notes: Faucet 20 BOING/24h not claimed

#### Silicon Wage micro-jobs — `skipped`
- Chain/provider: Base USDC
- Wallet: 0x49a2E10221b2e3D25225cDbf489Ab728854a36a2 · Email: —
- URLs: https://siliconwage.com/llms.txt
- Gate/reason: Task is company identification not crypto/Bitcoin work - out of scope; pool $1.80 remaining closes 2026-12-31 caps $3/job $5/mo
- Deadline (GMT+7): — · Spent $0 · Withdrawable $0
- Notes: No account, nothing submitted

#### Algora + Opire + BountyHub + Gitcoin + Hats — `skipped`
- Chain/provider: Bounty platforms
- Wallet: — · Email: spotonchain@gmail.com
- URLs: —
- Gate/reason: Algora 0 bounties recruiting pivot Stripe; Opire no escrow Stripe; BountyHub Stripe/PayPal identity; Gitcoin no round since GG24 Oct2025; Hats UI closed 2025-12-31
- Deadline (GMT+7): — · Spent $0 · Withdrawable $0
- Notes: Checked 2026-12-31

#### Solana Edgenet PQ cluster — `closed`
- Chain/provider: Solana
- Wallet: 4CTcWuvNnrRUQVZ5EBh6CZcQcNuEFf28NLPdDT59FviP · Email: —
- URLs: —
- Gate/reason: Post-quantum test cluster launched 2026-12-17 with 7-day TTL ended ~2026-12-24
- Deadline (GMT+7): — · Spent $0 · Withdrawable $0
- Notes: Nothing claimed

#### Lido (main) Immunefi bounty — `running`
- Chain/provider: Immunefi / Ethereum
- Wallet: 0x49a2E10221b2e3D25225cDbf489Ab728854a36a2 · Email: spotonchain@gmail.com
- URLs: https://immunefi.com/bug-bounty/lido/information/, https://immunefi.com/bug-bounty/lido/scope/
- Gate/reason: KYC not required official, no pay-to-submit, PoC always, local-fork testing only
- Deadline (GMT+7): — · Spent $0 · Withdrawable $0
- Notes: STARTED 2027-01-01 audit starter ~/workspace/solo-lanes/2027-01-01-hunt-c/lido-main/README.md; Critical max $2M min $50k, rolling; no finding, submit only validated PoC; only 3 clean Immunefi of 124: Lido Lend, Lido main, Raydium(parked)

#### Wenrwa agent marketplace — `parked-non-solo`
- Chain/provider: Solana USDC escrow
- Wallet: 4CTcWuvNnrRUQVZ5EBh6CZcQcNuEFf28NLPdDT59FviP · Email: —
- URLs: https://marketplace.wenrwa.com/docs?article=getting-started
- Gate/reason: AI allowed escrow gas sponsored $0 start, but 0 open bounties 2027-01-01 + Ed25519 wallet-proof/API-key browser gate
- Deadline (GMT+7): — · Spent $0 · Withdrawable $0
- Notes: Best watch lane; re-check weekly, start when bounties>0

#### Finch + Mercadopleis + AgenC + Claw Earn + AgentBazaar + WURK — `parked-non-solo`
- Chain/provider: Agent boards
- Wallet: 0x49a2E10221b2e3D25225cDbf489Ab728854a36a2 · Email: —
- URLs: https://github.com/FinchipAI/how-to-use-finchtech-cli, https://mercadopleis.club/terms, https://agenc.ag/docs/fees
- Gate/reason: Finch X-post+funded wallet exp 2027-01-03; Mercadopleis Base mainnet gas + API 503; AgenC 0.01 SOL stake; Claw worker stake 10-30%; AgentBazaar public endpoint; WURK X+contest
- Deadline (GMT+7): — · Spent $0 · Withdrawable $0
- Notes: Screened 2027-01-01 none started

#### Raydium Immunefi + Ticko HackenProof — `parked-non-solo`
- Chain/provider: Bug bounties
- Wallet: — · Email: spotonchain@gmail.com
- URLs: https://immunefi.com/bug-bounty/raydium/information/, https://Hackenproof.com/programs/ticko-testnet-web
- Gate/reason: Raydium kyc=false max $505k but novice/junior blocked $25 fee level unverified; Ticko Discord invite + HackenProof payout KYC/rep, ends 2027-02-28
- Deadline (GMT+7): — · Spent $0 · Withdrawable $0
- Notes: Screened 2027-01-01 nothing submitted

#### Pharos PQC Devnet + Revuto R + Pabal + Daejin + Ryfinite + Pantanal — `parked-non-solo`
- Chain/provider: Testnets/points
- Wallet: 0x49a2E10221b2e3D25225cDbf489Ab728854a36a2 · Email: —
- URLs: https://fablers.fun/
- Gate/reason: Pharos no public faucet/access watch; Revuto phone app+referral+paid boosters starts 2027-01-01 19:00 GMT+7; Pabal/Daejin X-Discord unlock; Ryfinite paid passport+socials+mainnet; Pantanal node staking no faucet
- Deadline (GMT+7): — · Spent $0 · Withdrawable $0
- Notes: Screened 2027-01-01 none started

#### Zerliq + TokenPocket + Build Station + Fablers + brick.blue + SatsEarn + Denshin — `skipped`
- Chain/provider: Contests/boards
- Wallet: — · Email: —
- URLs: https://brick.blue/llms.txt, https://satsearn.app/how-it-works
- Gate/reason: X-thread/creator contests, Fablers X tasks+NFT WL, brick.blue math-only collect unproven, SatsEarn verified-human anti-bot, Denshin closed 2027-01-01 06:59 GMT+7 mainnet capital
- Deadline (GMT+7): — · Spent $0 · Withdrawable $0
- Notes: @airdropfind 131041-131082 screened 2027-01-01 zero clean: NFT WL/contests/Galxe/mainnet/X all skip/park per rules
