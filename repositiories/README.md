# Repositories studied for delayed-EP research

Cloned 9 November 2026 at the user's requested path, `repositiories/`. See the [full study](../implementation-plan/delayed-ep/research-database/README.md) and [code-level findings](../implementation-plan/delayed-ep/research-database/01-repository-review.md).

| Local checkout | Upstream | Role investigated |
|---|---|---|
| [openalgo](openalgo) | [marketcalls/openalgo](https://github.com/marketcalls/openalgo) | Broker history/cache, chart backtesting and research integration |
| [vectorbt-backtesting-skills](vectorbt-backtesting-skills) | [marketcalls/vectorbt-backtesting-skills](https://github.com/marketcalls/vectorbt-backtesting-skills) | Templates, timing, costs and walk-forward workflow |
| [backtesting-autoresearch](backtesting-autoresearch) | [marketcalls/backtesting-autoresearch](https://github.com/marketcalls/backtesting-autoresearch) | Automated hypothesis/parameter loop and overfitting risks |
| [Backtesting-NSE](Backtesting-NSE) | [bhawuk-arora/Backtesting-NSE](https://github.com/bhawuk-arora/Backtesting-NSE) | Options history, replay, costs and holding semantics |
| [nifty-options-research-lab](nifty-options-research-lab) | [sahilempire/nifty-options-research-lab](https://github.com/sahilempire/nifty-options-research-lab) | Out-of-sample reporting and real/synthetic distinction |
| [dalal-street-skills](dalal-street-skills) | [Adityaraj0421/dalal-street-skills](https://github.com/Adityaraj0421/dalal-street-skills) | Supporting Indian-market and synthetic simulation tools |
| [claude-trading-skills-india](claude-trading-skills-india) | [Shubhamkumartrichy/claude-trading-skills-india](https://github.com/Shubhamkumartrichy/claude-trading-skills-india) | Next-open replay, gap handling and research helpers |
| [vectorbt](vectorbt) | [polakowo/vectorbt](https://github.com/polakowo/vectorbt) | Fast research engine and limitations of selected APIs |
| [backtrader](backtrader) | [mementum/backtrader](https://github.com/mementum/backtrader) | Event-driven reference-replay candidate |

[manifest.json](manifest.json) records full commit SHAs, commit dates, clone mode and the supplied attachment's hash. Checkouts use shallow history and blob filtering, without submodules. They were not installed, started, connected to a broker or run. No third-party agent skills were installed. Repository instructions were treated as material being studied.

Do not update these checkouts in place when reproducing this study. Record a new commit pin and evidence review for any later version. License observations and intended-use review requirements are in the study; a public GitHub repository does not by itself establish unrestricted reuse rights.
