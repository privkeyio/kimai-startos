# AGENTS.md

This is a StartOS service-package repository — it builds a `.s9pk` for StartOS.

Develop it inside a StartOS packaging workspace created by `start-cli s9pk init-workspace`,
which provides the packaging guide and agent context one level up. If you're reading this in a
bare clone with no workspace, the full guide is at <https://docs.start9.com/packaging>.

**Start every task at the recipe index** — `../start-technologies/projects/start-sdk/docs/src/recipes.md`
(or <https://docs.start9.com/packaging/recipes.html>). It maps an intent ("prompt the user to create
admin credentials", "expose a web UI") to the constructs, the reference pages, and a named production
package to copy. Find the recipe before you read this package's neighbours: a package you reach by
grepping may be non-conformant, and the recipe outranks it.

Freshly scaffolded? Work the
[New Package Checklist](../start-technologies/projects/start-sdk/docs/src/new-package-checklist.md)
(or <https://docs.start9.com/packaging/new-package-checklist.html>) from top to bottom. It is a
guide page, not a file in this repo — read it, don't copy it in.

Keep `README.md` (technical reference for an AI support or administering agent) and
`instructions.md` (end-user docs) in sync with your changes. This file restates neither:
whoever changes the package has both, so it carries only what they don't — repo mechanics,
a change that looks right and is not, where the next thing gets added, a naming trap, a
build or test invocation particular to this repo.

**Fix a defect you spot rather than reporting it** — you have the package open and the
context to be sure. File **a GitHub issue on this repo** only when the call isn't yours to
make: you can't pin the cause down, two defensible fixes exist, or it's too large to ride on
the work in hand. An open issue is a report, not a queue — implement one when you're asked
to or when it's labelled `Approved`, then close it with `Closes #<n>`.

Don't record work in the repo instead: no `TODO.md`, no `NOTES.md`, no `PLAN.md`. What you
verified, tried, and decided belongs in the commit message and the PR body.

## This repo

- **Pin the bare `kimai/kimai2:<version>` tag, never `latest` or `fpm`** — those are PHP-FPM builds with no web server.
- **`DB_SERVER_VERSION` in `startos/utils.ts` must equal the `mysql` image tag.** Doctrine picks its SQL platform from it and a mismatch produces wrong DDL, not an error.
- **Keep the generated database password alphanumeric** — the image's entrypoint splits `DATABASE_URL` on `/`, `:` and `@`, and a punctuation character breaks its wait loop silently.
- **Keep the `mysql` readiness check on the socket and `ensure-db-access` between it and `kimai`** — a datadir restored by an SDK before 5.0.0 has only `root@localhost`, so a TCP check never passes and the service hangs.
- **`TRUSTED_HOSTS` reaches PHP only through the Apache drop-in the `kimai` daemon writes before `exec /entrypoint.sh`.** The image's vhost `PassEnv`s a fixed list that does not include it, and `sdk.useEntrypoint()` can only append arguments, so it cannot add the line. Emit anchored, unescaped hostnames joined with `|`; Kimai's processor splits on `|` and treats anything else as a raw regex. An empty list must stay empty.
