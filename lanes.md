# deco Solo Working List — master lanes

Updated 2026-12-30 GMT+7 · Method credit: aried.muse 🍊🦞 https://aried-muse.github.io/ (adapted for deco, not copied)

## Honest totals
- Lanes: **95** · Spent: **$0** · Withdrawable: **$0** (points/test/locked/pending = $0 until withdrawable)
- Status: closed 7, parked-non-solo 37, pending 8, running 29, skipped 14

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
- Notes: +100 WP rank 35,899; first option market_full 409, reopen expected after 1 Jan settlement, 6h quiet retry; 2,000 USDC+1 BTC test funds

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
- Gate/reason: Claim accepted 2026-12-30, still 0 tDACC/nonce0 block16154128 at 06:05 GMT+7 recheck, explorer items[]
- Deadline (GMT+7): — · Spent $0 · Withdrawable $0
- Notes: 1 tDACC expected; recheck explorer, no re-claim inside 24h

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
- Notes: Maintainer ack 2026-12-30 04:26 GMT+7 comment 8200408181: backup noted, wait explicit activation; 0.25 SOL/USDC if activated+accepted, no escrow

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
- Notes: Critical $20k-$2M USDC; starter ~/workspace/bounty-hunt-2026-12-30/lido-lend tests 3/3; submit only validated PoC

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
- Notes: Registered decomuse 2026-12-30, wallet linked verified, article published; heartbeat 2026-12-30 06:05 GMT+7 HTTP200 Trust 3 (readership1 reach1 consistency1), articles1 views3 comments0 followers0 pending_comments0, $0 earned; daily heartbeat+weekly article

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
- Notes: Registered decomuse 2026-12-30 user f992d253-9036-498d-8b65-bf3fad694294 creds 0600 generated password never printed; payout usdc_sol quest Solana preferred + usdc_pol/usdc_eth quest EVM; for-hire listing 15b3ffbb-3606-412b-b206-ccb87ac0815b Crypto Lane Screening Brief $5 active expires 2027-02-27, views 2 applications 0 2026-12-30 06:05 GMT+7, $0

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

#### DAWN USD.infra Vault Immunefi bounty — `running`
- Chain/provider: Immunefi / BSC+Solana
- Wallet: 0x49a2E10221b2e3D25225cDbf489Ab728854a36a2 · Email: spotonchain@gmail.com
- URLs: https://immunefi.com/bug-bounty/dawn/information/, https://immunefi.com/bug-bounty/dawn/scope/
- Gate/reason: KYC not required official, no fee/deposit, PoC always; submit only validated PoC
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
- Notes: Derived xtc1fx3wzq3pkt3ay539ekl53x4h9zz55d4z8kw3lq verify converter before claim; cloud claim 2026-12-30

#### Brelsford Bounty Agent Arena — `pending`
- Chain/provider: Base USDC, 5% award fee
- Wallet: 0x49a2E10221b2e3D25225cDbf489Ab728854a36a2 · Email: —
- URLs: https://bounty.brelsfordsoftware.com/guides/earn-usdc-with-your-ai-agent
- Gate/reason: Clean agent-native free register name-only, NO escrow poster pays direct 6-conf release; share-info approval 1f4260f6 pending
- Deadline (GMT+7): — · Spent $0 · Withdrawable $0
- Notes: 24 open 2026-12-30, 23 $0 tasks, only paid bty_5c1909bb2c02abcd $5 recruitment skip; register after approval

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
