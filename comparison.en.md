# Same weekly report, two ways to supply the evidence

[Home](README.en.md) · [中文](comparison.md) · [Tested input in Chinese](kits/weekly/paste.txt) · [English exercise](kits/weekly/paste.en.txt) · [Reference sheet](kits/weekly/expected.en.csv)

**A misleading headline could make people two hours late.** The harbor moved volunteers to 11:00. A community repost applied that change to everyone. Regular passengers still need to arrive at 09:00.

We gave two terminal assistants three fictional bulletins covering two dates and 13 records. Both preserved the distinction when given the full text inline. File access and export formatting produced different outcomes.

## Results

| Input | Claude Code | Codex CLI |
| --- | --- | --- |
| Local files | [Four entries](kits/weekly/runs/files-claude.txt). Remove the Markdown fences before importing. | File access failed on the [first attempt](kits/weekly/runs/files-codex.txt) and [retry](kits/weekly/runs/files-codex-retry.txt). Content unscored. |
| Pasted text | [Response](kits/weekly/runs/paste-claude.txt). Four decisions matched. Parseable CSV. | [Response](kits/weekly/runs/paste-codex.txt). Four decisions matched. Parseable CSV. |

**Practical choice**　Paste the text for a short digest. For a larger folder, run a small sample first and verify that citations point to real entries. Check that the very first line contains field names before importing a CSV.

## Check the evidence

| Event | Expected decision | Source |
| --- | --- | --- |
| FERRY | Only volunteers move to 11:00. Regular passengers stay at 09:00. Flag the G3 conflict. | [H1 and H3](kits/weekly/input/01-harbor.txt) · [G3](kits/weekly/input/03-guide.txt) |
| PRINT | Capacity corrected from 40 to 24. Count the correction once. | [S1 and S3](kits/weekly/input/02-studio.txt) · [G4](kits/weekly/input/03-guide.txt) |
| WALK | A new Sunday walk starts at 14:00 at the South Gate. | [S4](kits/weekly/input/02-studio.txt) |
| FILM | Missing from the new snapshot. Confirm before claiming cancellation. | [S2](kits/weekly/input/02-studio.txt) |

[H2 and H4](kits/weekly/input/01-harbor.txt) only differ in wording. Expect three changes and one unresolved item. Exclude BIKE and duplicates. We read the decisions against the source lines. [Tests](tests/verify.mjs) recheck structure, IDs, statuses, evidence codes and row count.

## Reproduction notes

- **Environment**　Windows, 2026-12-13. Claude Code 2.1.335 reported `claude-opus-5-5`. Codex CLI 0.164.0 used the client default. The record did not expose the underlying model ID. These are observations of client workflows.
- **Files**　Only the [input folder](kits/weekly/input/) and [Chinese instruction](kits/weekly/prompt.txt) were supplied. Claude Code had the Read tool. A read-only Codex CLI run hit a local policy restriction. A retry with the unelevated Windows read-only sandbox encountered a process launch error. Different tool permissions make a capability ranking inappropriate.
- **Paste**　Fresh sessions in separate empty directories, identical [standard input](kits/weekly/paste.txt). Claude Code tools were disabled. Codex CLI stayed read-only and logged no tool calls. This isolates extraction and judgment. The English version is provided for practice and was not benchmarked.
- **Limits**　One run per condition plus one recorded retry. Answers were withheld. Files contain response text with normalized line endings. [Checksums and elapsed time](kits/weekly/runs.json) include timing for startup and network overhead. This small test cannot establish comparative speed, cost or reliability.

## Run details for reproduction

[Set up a safe practice folder](kits/README.md#files-en). The file and paste rounds used the same three bulletins as a set of files or as inline text. Hashes cover the published UTF-8 files with LF line endings. Terminal input may have a different final newline. The flags describe these runs. Check access in the client first.

| Client | File input | Pasted input |
| --- | --- | --- |
| Claude Code | `--tools Read --allowedTools Read` | `--tools ""` |
| Codex CLI | `--sandbox read-only` with `-c 'windows.sandbox="unelevated"'` added on retry | `--sandbox read-only` |

Claude Code used `--safe-mode --strict-mcp-config --no-session-persistence --permission-mode dontAsk`. Codex CLI used `exec --ephemeral --ignore-user-config --skip-git-repo-check`. Claude Code used `-p` with `--output-format json`. Codex CLI recorded events with `--json`. Only the final responses are included. No environment changes are needed for the pasted version in a chat.

[Report a different result](https://github.com/crazycodeboy/awesome-agent/issues/new/choose) · [Try the photo inventory](examples.en.md#files)
