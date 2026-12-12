# Changesets

Run `pnpm changeset` when a change should reach npm users (a CLI fix or feature), pick the bump,
and commit the generated file. On `main`, the release workflow turns pending changesets into a
"Version Packages" pull request; merging it publishes to npm.

Component changes in `docs/src/registry` do not need a changeset: the registry is deployed with
the docs site, and the CLI always reads it live.
