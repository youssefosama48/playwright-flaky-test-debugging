# Incident RCA: intermittent suite failures

All faults below were injected on purpose. No real outage or failure rate was measured.

| Case | How produced | Signal | Class | Action |
|------|--------------|--------|-------|--------|
| 503 | route fulfill | `ENVIRONMENT: HTTP 503` | Environment | check site, rerun later |
| network | route abort | `ENVIRONMENT: site unreachable` | Environment | check network/site |
| test | wrong test id | element not found, page is healthy | Test defect | fix locator |
| app | `problem_user` | duplicate product images | App defect | report bug |
| BUG-901 run 4 | observed | evidence not saved | Inconclusive | keep artifacts |

**Impact:** a red run alone does not say who must act.

**Root cause of slow triage:** navigation failures were not labelled and evidence could be overwritten.

**Correction:** label environment failures in `login`; keep reports from CI.

**Prevention:** classify only from evidence; mark unknown cases inconclusive.