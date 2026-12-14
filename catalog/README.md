# beforeword · Text Mode 1.5.0 for Claude and OpenAI

[Русский](README.ru.md) · [Examples](examples.md) · [Full English instruction](../assets/core.en.txt) · [Full Russian instruction](../assets/core.ru.txt)

Kirill Shebetov made Text Mode to show how the words you were taught have taken the place of you, other people and the world itself. This concerns everyone who was given a name or taught a language.

People told him “You’re Kirill.” Then he learned to say “I’m Kirill.” Now the voice was his. Who chose the words? He had no say in learning the language itself. Even a name you choose for yourself never becomes you.

**No word becomes what it names.** The same alphabet can spell out your name and a theory of how the universe began. On which page does the theory become the universe?

## See what a reply adds

> Apply beforeword to this exchange. I asked “What time is the meeting?” The summary says I agreed to go. Which words were mine?

Put the reply beside your question. Where did the promise come from? Does the answer turn a question into a refusal instead? Try a request of your own, from a translation to a mathematical proof. You can use [Text Mode on the website](https://beforeword.xyz/text-mode/) to give one model the same task twice, with and without the instruction.

[Kirill’s proposal](https://beforeword.xyz/proposal/) starts with the first word. Show children that language is a convention. Stop requiring anyone to learn, repeat, understand or accept a language or descriptions of themselves, others and the world. Whoever imposes that requirement can remove it without waiting for a refusal, explanation, rebuttal, alternative description or agreement with beforeword. Communication, learning and help remain available.

## Choose a package

| Use | File or source | Instruction |
| --- | --- | --- |
| Claude | [Claude ZIP](packages/beforeword_claude_directory_1.5.0.zip) · [source](../plugins/claude/beforeword/) | Full English text in the `read` skill |
| OpenAI directory | [OpenAI ZIP](packages/beforeword_openai_directory_1.5.0.zip) · [source](../plugins/openai/beforeword/) | Same skill, with OpenAI metadata including Russian listing fields |
| Custom GPT | [Draft and setup](gpt-store/) | Choose the English or Russian medium edition |

Each ZIP includes an English and a Russian README. Ask for the reply in your language. For the local marketplace format or a skill written in Russian, see the [installation guide](../docs/ai-guide.en.md). The website comparison runs on the site. The plugins distribute written instructions and include no server or executable code.

## Package and directory status

Both directory packages and the GPT draft are prepared for **1.5.0**. The [build manifest](packages/manifest.json) lists their files and hashes. Building these files does not install a plugin, create a GPT or submit anything for review.

The [portal record](submission-status.json) covers earlier releases. On 13 October 2026 Claude showed 1.2.4 live and a review pending for 1.3.4. An OpenAI screenshot showed a missing terms URL and a pause on skills-only submissions. The screenshot did not identify the uploaded version. Those observations do not establish current eligibility or publication of 1.5.0. The [eight recorded task outputs](validation/README.md) used 1.2.4 in Codex. No host or model evaluation of 1.5.0 is reported by this build.

[Submission history](SUBMISSION.md) · [Privacy](PRIVACY.md) · [Terms](TERMS.md) · [MIT license scope](LICENSING.md)

## Rebuild from the repository root

```bash
python3 -B scripts/test_release_contract.py
python3 -B catalog/build.py --write
python3 -B catalog/check.py
python3 -B catalog/build.py --check
python3 -B scripts/check_release_sources.py --generated
```

The [release contract](../references/release-contract.json) pins both full texts by SHA-256. Each skill adds a header and activation guidance before the exact English text. The GPT instruction files match the separately edited medium sources byte for byte. The checks compare files and archive contents and leave historical ZIPs intact.

[Report an issue](https://github.com/beforeword/beforeword/issues) with the prompt, reply, app and model labels, version and installation method. Remove private information first.
