#!/usr/bin/env python3
"""Build the Chrome runtime archive, with an explicit file allowlist and hashes."""
import argparse
import hashlib
import io
import json
from pathlib import Path
import stat
import zipfile

ROOT = Path(__file__).resolve().parents[1]
LOCALES = (
    'ar', 'cs', 'de', 'el', 'en', 'es', 'fr', 'he', 'hi',
    'id', 'it', 'ja', 'ko', 'nl', 'pl', 'pt_BR', 'pt_PT', 'ru',
    'sv', 'th', 'tr', 'uk', 'vi', 'zh_CN', 'zh_TW',
)
LOCALES = (
    'ar', 'cs', 'de', 'el', 'en', 'es', 'fr', 'he', 'hi',
    'id', 'it', 'ja', 'ko', 'nl', 'pl', 'pt_BR', 'pt_PT', 'ru',
    'sv', 'th', 'tr', 'uk', 'vi', 'zh_CN', 'zh_TW',
)
LOCALES = (
    'ar', 'cs', 'de', 'el', 'en', 'es', 'fr', 'he', 'hi',
    'id', 'it', 'ja', 'ko', 'nl', 'pl', 'pt_BR', 'pt_PT', 'ru',
    'sv', 'th', 'tr', 'uk', 'vi', 'zh_CN', 'zh_TW',
)
FILES = (
    *(f'_locales/{locale}/messages.json' for locale in LOCALES),
    'alphabet.js',
    'analysis-core.js',
    'analysis-examples.js',
    'analysis-model.js',
    'assets/arrow.webp',
    'assets/ballpoint.6a8b8ddefe75.woff2',
    'assets/before.webp',
    'assets/brand.svg',
    'assets/compare.webp',
    'assets/globe.webp',
    'assets/golos.177af0794fb0.woff2',
    'assets/hand.9e083338b2f6.woff2',
    'assets/icon-source.svg',
    'assets/ink.svg',
    'assets/iris.svg',
    'assets/loupe.svg',
    'assets/reset.webp',
    'assets/rule-b.webp',
    'background.js',
    'brand.css',
    'compare.css',
    'compare.js',
    'desk.css',
    'dictionary-core.js',
    'dictionary-ui.js',
    'dictionary.css',
    'form-core.js',
    'icons/icon-128.png',
    'icons/icon-16.png',
    'icons/icon-32.png',
    'icons/icon-48.png',
    'instructions.js',
    'language-labels.js',
    'language-tools.js',
    'language-ui.js',
    'language.css',
    'manifest.json',
    'pages.css',
    'pages.js',
    'panel.css',
    'panel.html',
    'panel.js',
    'platform.js',
    'privacy.html',
    'provider-auth.js',
    'providers.js',
    'questions.css',
    'reading-guide.css',
    'reading-guide.js',
    'reading-surface.js',
    'sample-texts.js',
    'selection.js',
    'service-config.js',
    'settings.css',
    'theme.css',
    'theme.js',
    'welcome.html',
)

def digest(raw):
    return hashlib.sha256(raw).hexdigest()

def build(source):
    entries = {}
    for name in FILES:
        path = source / name
        if path.is_symlink() or any(p.is_symlink() for p in path.parents):
            raise ValueError('Symlink source refused: ' + name)
        before = path.stat()
        data = path.read_bytes()
        after = path.stat()
        if not data or len(data) != before.st_size or (before.st_size, before.st_mtime_ns, before.st_ino) != (after.st_size, after.st_mtime_ns, after.st_ino):
            raise ValueError('Incomplete or changing source refused: ' + name)
        entries[name] = data
    policy = json.loads((ROOT / 'tools/release-policy.json').read_text())
    if (len(entries) != len(FILES) or len(entries) != len(policy['runtimeFiles'])
            or set(entries) != set(policy['runtimeFiles'])):
        raise ValueError('Runtime file allowlist changed')
    protected = set(policy['protectedFiles'])
    mutable = set(policy['mutableFiles'])
    if mutable & protected or mutable | protected != set(entries):
        raise ValueError('Every runtime file must have exactly one policy')
    for name, expected in policy['protectedFiles'].items():
        if digest(entries[name]) != expected:
            raise ValueError('Protected runtime changed: ' + name)
    selection_guard = json.loads((ROOT / 'tools/selection-brand-guard.json').read_text())
    if not selection_guard['reversalVerified'] or digest(entries['selection.js']) != selection_guard['candidateSha256']:
        raise ValueError('Selection changed beyond reviewed edits')
    lines = entries['selection.js'].decode('utf-8').splitlines(keepends=True)
    for edit in reversed(selection_guard['interactionChanges']):
        start = edit['line'] - 1
        after = edit['after'].splitlines(keepends=True)
        if start < 0 or start > len(lines) or lines[start:start + len(after)] != after:
            raise ValueError('Selection edit does not match candidate')
        lines[start:start + len(after)] = edit['before'].splitlines(keepends=True)
    if digest(''.join(lines).encode('utf-8')) != selection_guard['wordmarkSha256']:
        raise ValueError('Selection failed to restore previous wordmark revision')
    pin = json.loads((ROOT / 'release-pin.json').read_text())
    contract = json.loads((ROOT.parents[1] / 'references/release-contract.json').read_text())
    if contract['status'] != 'selected' or pin['version'] != contract['version'] or policy['instructionVersion'] != contract['version']:
        raise ValueError('Instruction release differs from selected release contract')
    prefix = "'use strict';\nglobalThis.BeforewordInstructions = Object.freeze({version:'" + pin['version'] + "',core:"
    wrapped = entries['instructions.js'].decode('utf-8')
    if not wrapped.startswith(prefix) or not wrapped.endswith("});\n"):
        raise ValueError('Unexpected instruction wrapper')
    core = json.loads(wrapped[len(prefix):-4]).encode('utf-8')
    canonical = (ROOT.parents[1] / 'assets/core.en.txt').read_bytes()
    if digest(core) != pin['sha256'] or len(core) != pin['bytes'] or core != canonical or digest(core) != contract['core_sha256']['en']:
        raise ValueError('Complete core differs from approved pin')
    manifest = json.loads(entries['manifest.json'])
    comparison = dict(manifest, version=policy['baselineManifest']['version'])
    if comparison != policy['baselineManifest']:
        raise ValueError('Manifest field changed beyond release version')
    package = json.loads((ROOT / 'package.json').read_text())
    if manifest['manifest_version'] != 3 or manifest['version'] != policy['version'] or package['version'] != policy['version']:
        raise ValueError('Unexpected release manifest')
    if set(manifest['permissions']) != {'activeTab', 'scripting', 'storage', 'sidePanel', 'contextMenus'}:
        raise ValueError('Review changed permissions before packaging')
    if manifest['host_permissions'] != ['https://api.beforeword.xyz/*']:
        raise ValueError('Review changed mandatory hosts before packaging')
    for required in (manifest['background']['service_worker'], manifest['side_panel']['default_path'],
                     manifest['options_ui']['page'], *manifest['icons'].values()):
        if required not in entries:
            raise ValueError('Missing manifest resource: ' + required)
    out = io.BytesIO()
    with zipfile.ZipFile(out, 'w', zipfile.ZIP_DEFLATED, compresslevel=9) as archive:
        for name, data in sorted(entries.items()):
            info = zipfile.ZipInfo(name, (*map(int, policy['date_utc'].split('-')), 0, 0, 0))
            info.create_system = 3
            info.external_attr = (stat.S_IFREG | 0o644) << 16
            info.compress_type = zipfile.ZIP_DEFLATED
            archive.writestr(info, data, compresslevel=9)
    raw = out.getvalue()
    with zipfile.ZipFile(io.BytesIO(raw)) as archive:
        if archive.testzip() or {n: archive.read(n) for n in archive.namelist()} != entries:
            raise ValueError('ZIP byte verification failed')
    return raw, {name: {'sha256': digest(data), 'bytes': len(data)} for name, data in sorted(entries.items())}

def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--source', type=Path, default=ROOT / 'extension')
    parser.add_argument('--output', type=Path, default=ROOT / 'build')
    args = parser.parse_args()
    raw, members = build(args.source.resolve())
    if raw != build(args.source.resolve())[0]:
        raise ValueError('Non-deterministic build')
    args.output.mkdir(parents=True, exist_ok=True)
    policy = json.loads((ROOT / 'tools/release-policy.json').read_text())
    name = 'beforeword-' + policy['version'] + '-chrome.zip'
    (args.output / name).write_bytes(raw)
    report = {'version': policy['version'], 'file': name, 'sha256': digest(raw), 'bytes': len(raw),
              'files': members, 'instruction': json.loads((ROOT / 'release-pin.json').read_text()), 'reproducible': True, 'storeSubmitted': False, 'installedTested': False, 'installedExtensionProviderTested': False}
    (args.output / 'chrome-manifest.json').write_text(json.dumps(report, indent=2) + '\n')
    print(json.dumps({k: v for k, v in report.items() if k != 'files'}))

if __name__ == '__main__':
    main()
