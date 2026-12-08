# Data, migrations and pipelines

**Read when** a schema, a stored format or a data flow changes. Code can be rolled back; data often cannot.

## Migration rehearsal

1. Restore a copy with realistic **size and mess**: masked production data, or generated data with old oddities.
2. Record counts, sums and checksums *before*.
3. Run it. Time it. Watch which locks it takes and for how long.
4. Compare after: same counts, same totals, every old row explained.
5. Run the **old** application version against the new schema. It will be running during the deploy.
6. Run it a second time. Kill it half-way and run it again.
7. Roll back, and check that rows written meanwhile survive.

| Data to include | Because |
|---|---|
| nulls, empty strings, duplicates | the new constraint will meet them |
| the oldest rows | formats nobody remembers |
| the largest tenant | time and locks |
| soft-deleted and archived rows | usually forgotten |
| rows written during the migration | the gap between backfill and switch |

## Database rules

Test constraints by breaking them: insert the duplicate, the orphan, the negative. If the rule exists only in application
code, ask what a second writer will do.

## Pipelines and reports

| Check | Example |
|---|---|
| **Reconcile** | rows in = rows out + rows refused, with reasons |
| **Conserve** | sum of amounts equal at each stage |
| **Rerun** | same day processed twice gives the same result |
| **Late and corrected data** | yesterday's fix arrives today |
| **Fresh** | alarm when nothing arrives, not only when something fails |
| **Shape** | null rate, distinct count and range against last week |
| **One row by hand** | follow one real record from source to report |

The last one finds more wrong joins than all the others.

## Personal data

Do not copy it raw. Mask consistently so that joins still work, keep the odd shapes, and check that the mask really covers
free text, logs and attachments.

**Deletion and export requests:** check the main store, search, caches, warehouse, logs and processors. A restored backup must apply deletions
again. Withdrawn consent stops the next send.

**Deeper:** `../../determinism/references/test-data-and-environments.md`, `../../../wiki/service.md`.
