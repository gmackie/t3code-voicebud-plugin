# VoiceBud composer bridge plugin

Proof-of-concept plugin boundary for a local VoiceBud-to-T3 bridge. The plugin binds a recording to an explicit thread and draft, then accepts ordered transcript deliveries with replay and gap protection. The transport can be a local authenticated Unix socket; arbitrary T3 network access is not requested.

The protocol is based on the local IPC/composer direction explored in [upstream PR #4979](https://github.com/pingdotgg/t3code/pull/4979). VoiceBud’s own process, IPC, and storage remain plugin-internal; only thread reads and lifecycle events cross the T3 capability boundary.

```sh
bun install
bun test
bun run typecheck
```
