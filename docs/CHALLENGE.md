# The 10-minute challenge

**10 minutes. Kill one SaaS. If you want.** Ten minutes is a **target** for one scoped first workflow.

1. **Pick** one recipe from the [catalog](../README.md#catalog) or [catalog/index.json](../catalog/index.json).
2. **Write down, before the timer:** the scope, the acceptance checks (the recipe's `AT-n`), cold or warm start, and what is already installed.
3. **Start the timer** at the first command (or at your first message to an agent; say which).
4. **Run** the recipe with synthetic or authorized data. Count time spent waiting for your own approval.
5. **Stop the timer** when the last acceptance check finishes, pass or fail.
6. **Record** (optional): a case file following [cases/README.md](../cases/README.md), with evidence hashed under `evidence/runs/<case-id>/`. Failures are welcome. They are how recipes improve.

Fair comparisons: compare only the same recipe, scope and start mode. Do not compare a single-page tool with a multi-user ERP. Benchmarks of agents (tokens, cost, arms A–E) belong in [opensilk-benchmarks](https://github.com/hoanganh8389/opensilk-benchmarks), which requires at least five passing runs per arm before publishing a comparison.

What the first recorded runs show is in the [ledger](LEDGER.md).
