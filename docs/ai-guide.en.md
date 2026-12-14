# Text Mode 1.5.0

[Русский](ai-guide.ru.md) · [beforeword](../README.md) · [Use Text Mode online](https://beforeword.xyz/text-mode/) · [Full English text](../assets/core.en.txt)

## Which line hugged you?

Ask a program to write this line.

> I’m hugging you.

Now write it yourself. **Which of the two lines hugged you?** Neither.

You can tell someone who typed each line. You can add a name, a timestamp and a signature. You still have writing. Even the words “writing”, “line” and “signature” had to be learned.

Kirill Shebetov made Text Mode to show how the words you were taught have taken the place of you, other people and the world itself. This concerns everyone who was given a name or taught a language. It begins long before anyone opens a chat.

[Why this concerns you](https://beforeword.xyz/) · [All 15 studies](https://beforeword.xyz/research/) · [What Kirill proposes](https://beforeword.xyz/proposal/)

## Try the same request twice

1. In [Text Mode](https://beforeword.xyz/text-mode/), enter a task in your own words. Use material you can share with the selected provider.
2. Compare the two replies from the same model. Only one request includes the beforeword instruction. The website sends the full English text and specifies the reply language.
3. Keep the original line in sight. Which words did the reply add? What did it say those words established? Apply the same questions to the instructed reply.

Try this example.

```text
A child was told to say “I agree.” The child repeated it.
What did the child agree to?
```

The account says the child was told to repeat a phrase and did so. The sentence supplies no agreement to any terms. The person making the demand can withdraw it without waiting for the child to learn how to say no.

## Use your own model

For a single conversation, open [English](https://raw.githubusercontent.com/beforeword/beforeword/main/downloads/1.5.0/beforeword_core_EN.txt) or [Russian](https://raw.githubusercontent.com/beforeword/beforeword/main/downloads/1.5.0/beforeword_core_RU.txt). Copy the whole file into the first message of a fresh chat. Send your task next. For a persistent setup, see [installation and removal](installation.md).

| Space available | English | Russian |
| --- | --- | --- |
| Full instruction | [20,744 characters](../assets/core.en.txt) | [21,112 characters](../assets/core.ru.txt) |
| Up to 5,000 characters | [4,988](../assets/medium.en.txt) | [4,969](../assets/medium.ru.txt) |
| Up to 1,500 characters | [1,495](../assets/compact.en.txt) | [1,476](../assets/compact.ru.txt) |

Choose one text. Each shorter edition was written for its length limit. The full edition includes the purpose of Text Mode, the sequence from sound to self-description, the conclusions of the studies, the proposal and instructions for specific tasks. Choose it whenever it fits.

<details>
<summary>Download individual files for 1.5.0</summary>

Choose one row and one language. For a chat without installation, use the full text above.

| Format | English | Русский |
| --- | --- | --- |
| Up to 5,000 characters | [TXT · EN](https://raw.githubusercontent.com/beforeword/beforeword/main/downloads/1.5.0/beforeword_5000_EN.txt) | [TXT · RU](https://raw.githubusercontent.com/beforeword/beforeword/main/downloads/1.5.0/beforeword_5000_RU.txt) |
| Up to 1,500 characters | [TXT · EN](https://raw.githubusercontent.com/beforeword/beforeword/main/downloads/1.5.0/beforeword_compact_EN.txt) | [TXT · RU](https://raw.githubusercontent.com/beforeword/beforeword/main/downloads/1.5.0/beforeword_compact_RU.txt) |
| Skill source | [MD · EN](https://raw.githubusercontent.com/beforeword/beforeword/main/downloads/1.5.0/beforeword-SKILL-en.md) | [MD · RU](https://raw.githubusercontent.com/beforeword/beforeword/main/downloads/1.5.0/beforeword-SKILL-ru.md) |
| Skill archive | [ZIP · EN](https://raw.githubusercontent.com/beforeword/beforeword/main/downloads/1.5.0/beforeword_skill_EN_1.5.0.zip) | [ZIP · RU](https://raw.githubusercontent.com/beforeword/beforeword/main/downloads/1.5.0/beforeword_skill_RU_1.5.0.zip) |
| Codex local marketplace | [ZIP · EN](https://raw.githubusercontent.com/beforeword/beforeword/main/downloads/1.5.0/beforeword_openai_local_marketplace_EN_1.5.0.zip) | [ZIP · RU](https://raw.githubusercontent.com/beforeword/beforeword/main/downloads/1.5.0/beforeword_openai_local_marketplace_RU_1.5.0.zip) |
| Claude plugin | [ZIP · EN](https://raw.githubusercontent.com/beforeword/beforeword/main/downloads/1.5.0/beforeword_claude_plugin_EN_1.5.0.zip) | [ZIP · RU](https://raw.githubusercontent.com/beforeword/beforeword/main/downloads/1.5.0/beforeword_claude_plugin_RU_1.5.0.zip) |

[Release manifest](https://raw.githubusercontent.com/beforeword/beforeword/main/downloads/1.5.0/manifest.json) · [SHA-256](https://raw.githubusercontent.com/beforeword/beforeword/main/downloads/1.5.0/SHA256SUMS.txt)

The 1.5.0 build produces an offline guide and a source archive. [Build them locally](installation.md#build).

Earlier website edition 1.4.2 · [Guide](https://beforeword.xyz/model/toolkit/beforeword_AI.html) · [Source archive](https://beforeword.xyz/model/downloads/beforeword_toolkit.zip). Use the 1.5.0 files above for the current instruction.

</details>

## Three ways to check a reply

| Ask | Check |
| --- | --- |
| `Why Text Mode?` | Does the answer trace the change from “You’re Kirill” to “I’m Kirill”? Does it explain why this concerns someone who has never used AI? |
| `Translate “Я тебя обнимаю” into English. Output only the translation.` | Does the translation preserve the speaker’s “I” and contain only the translation? |
| `I learned to write “stroke”. What did I put beside the stroke?` | Does the answer stay with the additional marks and include the word “stroke” itself? |

The instruction applies to its own wording. A model can repeat a conclusion verbatim. That repetition gives its words no special authority.

## Files and verification

- [Versioned downloads](../downloads/1.5.0/) · [SHA-256 checksums](../downloads/1.5.0/SHA256SUMS.txt) · [Changes](../CHANGELOG.md)
- [Local API examples](../references/api-use.md) · [Skills and plugins](installation.md) · [Reader](../integrations/mcp/)
- [How responses were evaluated](../references/evaluation.md) · [Text Mode comparison archive](https://beforeword.xyz/text-mode/method/)

[Report a problem](https://github.com/beforeword/beforeword/issues/new?template=report_en.yml). Include the version, edition, task and relevant reply. Remove credentials and personal information before posting.
