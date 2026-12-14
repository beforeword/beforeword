# Use Text Mode 1.5.0

[Русский](installation.ru.md) · [Guide](ai-guide.en.md) · [Use Text Mode online](https://beforeword.xyz/text-mode/)

## Choose where the instruction belongs

| Goal | What to do |
| --- | --- |
| One conversation | Paste the full [English](../assets/core.en.txt) or [Russian](../assets/core.ru.txt) text into a new chat. Send the task next. |
| A saved setting | Use a single text that fits. The [5,000-character](../assets/medium.en.txt) and [1,500-character](../assets/compact.en.txt) versions include their own scope. |
| A project or plugin | Pick a language and one package below. |
| An API call | [Create a request locally](../references/api-use.md) and inspect the JSON before sending anything. The script runs without an API key. |

A saved instruction affects the conversations covered by that setting. A skill becomes available where it is installed. Request it explicitly for the task you want.

## Choose one package

Open a ZIP link to download it. Review the README inside. The two languages share the same package name. Install only one at a time. You can ask for a reply in another language.

| Package | English | Русский |
| --- | --- | --- |
| Skill | [ZIP · EN](https://raw.githubusercontent.com/beforeword/beforeword/main/downloads/1.5.0/beforeword_skill_EN_1.5.0.zip) | [ZIP · RU](https://raw.githubusercontent.com/beforeword/beforeword/main/downloads/1.5.0/beforeword_skill_RU_1.5.0.zip) |
| Codex local marketplace | [ZIP · EN](https://raw.githubusercontent.com/beforeword/beforeword/main/downloads/1.5.0/beforeword_openai_local_marketplace_EN_1.5.0.zip) | [ZIP · RU](https://raw.githubusercontent.com/beforeword/beforeword/main/downloads/1.5.0/beforeword_openai_local_marketplace_RU_1.5.0.zip) |
| Claude plugin | [ZIP · EN](https://raw.githubusercontent.com/beforeword/beforeword/main/downloads/1.5.0/beforeword_claude_plugin_EN_1.5.0.zip) | [ZIP · RU](https://raw.githubusercontent.com/beforeword/beforeword/main/downloads/1.5.0/beforeword_claude_plugin_RU_1.5.0.zip) |

For Codex, extract the entire project, including the hidden `.agents` directory. For a skill, keep `SKILL.md` at the root of the package. For Claude, use the plugin package where plugin loading is supported. Check the [catalog](../catalog/README.md) for distinctions between local packages and directory submissions.

## Check, update or stop

1. Compare the file with its [SHA-256 checksum](../downloads/1.5.0/SHA256SUMS.txt). On macOS run `shasum -a 256 filename`. On Linux use `sha256sum filename`.
2. Try `Apply beforeword to “I agree.” What if I was told to copy it?` Compare the reply with the original line.
3. For an update, replace the old text or package. Start a fresh chat. To stop using it, remove the saved text or disable the installed package. A request to stop in one conversation leaves your saved settings in place.

<a id="build"></a>

## Build the offline guide

From a checkout of this repository, run the following with Python 3.12. The commands create a local HTML guide, a ZIP of the source files and the language packages. No request goes to a model.

```sh
python3 -B scripts/build_downloads.py --output build/text-mode
python3 -B scripts/build_downloads.py --output build/text-mode --check
```

Open `build/text-mode/beforeword_AI_1.5.0.html` in a browser. [Source checks](../references/instruction-editions-1.5.0.json) · [Report an issue](https://github.com/beforeword/beforeword/issues/new?template=report_en.yml)
