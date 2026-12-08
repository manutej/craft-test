# Test data and environments

**Read when** tests fail because of data, accounts or "the environment".

## Data

| Way | Good for | Watch |
|---|---|---|
| **Built in the test** through API or builder | nearly everything | keep builders small, with valid defaults |
| **Fixed reference set**, read-only | countries, tax tables | nobody may change it |
| **Generated, large** | performance, pagination | real skew, not uniform |
| **Masked copy of production** | migrations, odd old shapes | privacy, size, staleness, legal basis |
| **Shared accounts** | nothing | the source of most "environment" problems |

1. Unique ids in every test: a run id plus a counter.
2. Show only the data that matters: `an_order(total=99.99)`.
3. Clean **before**, or use a new tenant; clean-up afterwards is a courtesy.
4. Two tenants always exist, so that leaks have somewhere to show.
5. Secrets come from a store, never from fixtures.

## Environments

| Environment | Use it for |
|---|---|
| In process and containers | most checks; each run gets its own |
| One environment for each pull request | journeys, exploration, showing people |
| Shared staging | checks with partners; deploy rehearsal |
| Production | smoke, canary, monitoring; test accounts clearly marked |

**Write down how each differs from production:** size, data, flags, limits, versions, certificates, third-party modes. Each
difference is something you have not tested.

## When the environment is blamed

1. Show it: health checks run before the suite, so "environment" is a result, not an opinion.
2. Ask whether production could get into the same state. A dependency restarting is not an excuse; it is Tuesday.
3. Count hours lost. That number buys containers.

**Deeper:** `flake-hunt.md`, `../../service-testing/references/data-and-migrations.md`, `../../../wiki/determinism.md`.
