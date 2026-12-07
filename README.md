# Reading the Riemann Proof

An interactive, fifteen-step walkthrough of the Alpöge–Claude proof of the Riemann Hypothesis (announced 20 November 2026, formalized in Lean 4), with the toy models computed live in the browser.

**Live page:** https://itselliott.github.io/riemann-explainer/

The structure and worked examples follow Michael Rubinstein's study guide, [An outline of the shortened proof of the Riemann Hypothesis](https://github.com/mrubinst/alpoge-claude-rh-explained), which in turn follows Luke Sernau's compact Lean edition at [lsernau/grh-lean](https://github.com/lsernau/grh-lean). Each step is tagged as *proved* (a human-checkable argument exists) or *from the Lean* (the formal proof is the only proof).

## What is computed live

| Bench | What it shows |
|---|---|
| 1 | Landau's one-sided bound: one zero's oscillation against a ceiling x^θ |
| 2 | Inert and split primes in ℚ(√−d) and the weight Λ(n)(1 − χ_d(n)) |
| 3 | The remainder R₁(y) of the prime sum, sieved to 10⁶, inside the ±y^(−1/2) envelope |
| 4 | Lemniscate derivatives A_n factored at the primes p ≡ 3 (mod 4), against ⌊np/(p²−1)⌋ |
| 5 | size(n) − ramp(n) for the lemniscate sine: the transcendental constant cancels |
| 6 | The period constant L′/L(1,χ_d) by the Gamma route (Chowla–Selberg, Lerch) and by the prime route |
| 7 | An exact 8×8 Gram determinant of derivative vectors, with guaranteed vs actual exponents |
| 8 | The cancellation of the main term h between Theorems A, B and C |
| 9 | Why the chain has √x lifts: linear gain against quadratic cost |

Every number was checked against the tables in Rubinstein's Appendix A.

## Files

- `index.html` — the page; no build step, no dependencies beyond Google Fonts.
- `lemniscate.json` — derivatives sl⁽ⁿ⁾(0) for n ≤ 2001, as log₁₀ magnitudes and prime-exponent tables, plus exact values for n ≤ 125.
- `lem2.mjs` — the Node script that generates `lemniscate.json` by exact integer recurrence from sl″ = −2 sl³ (about 5 s).

To run locally: `python3 -m http.server 3399` in this folder, then open http://localhost:3399/.

## Corrections

The proof has not been read by any human end to end, and this page explains it only as far as the sources above allow. If you find an error, open an issue or a pull request.
