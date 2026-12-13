# The missing briefing. Find the last row first.

[Home](../../README.en.md) · [简体中文](README.md) · [Exact prompt](prompt.txt) · [Shutdown guide](../../weekly/001.en.md)

All three commands exited with code 0. Only one correct report reached its folder. I introduced two failures to find out what an exit code misses.

| Shanghai time · logs | Input | Original Chinese answer | Receipt |
| --- | --- | --- | --- |
| [22:28:23](normal.json) | [CSV](normal.csv) | 2026-12-13,51 总件数 86 | [Inbox copy](report.txt), exact match |
| [22:28:36](missing-file.json) | — | 未读到 sales.csv | Skipped |
| [22:28:47](missing-inbox.json) | [CSV](missing-inbox.csv) | 2026-12-13,88 三天合计123件 | No destination |

**Check a value you never put in the prompt.** The control ended with 51. Add 14 and 21 for 86. The script checked the last row and sum, wrote the answer, then compared every character.

**No source.** My script skipped delivery when the checks failed. The answer said the file could not be read. Changing the destination would not help.

**No destination.** The assistant correctly added 14, 21 and 88. The write raised DirectoryNotFoundException. Running the model again would repeat a calculation that was already correct.

## Try it on your assistant

1. Save either sample as sales.csv in a fresh test folder. Change the final number without telling the assistant.
2. Give the prompt to a file-capable assistant and ask for a private reply. Check the final row and total yourself.
3. If there is a delivery step, check the timestamp and text at the destination before retrying to avoid duplicate sends.

**Scope**　2026-12-13. Windows, Claude Code 2.1.335, safe mode, Read only. PowerShell waited about six seconds per run inside a local process. Final sales values were generated locally. The script, not the model, handled local delivery after checking for the row and sum as substrings. I checked the math by hand too. The replay below checks the exact text of the inbox copy and the complete numerical total. This is a small fixture, not a general report validator. No persistent scheduler, shutdown test or messaging service was used.

[Verify saved data without a model call](replay.mjs) · node field/receipt/replay.mjs
