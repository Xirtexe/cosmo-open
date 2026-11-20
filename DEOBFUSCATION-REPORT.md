# Deobfuscation report

## Result

- JavaScript files scanned: 28
- Obfuscated JavaScript files decoded and cleaned: 26
- JavaScript files that were already unobfuscated and kept unchanged: 2
- JavaScript files that failed the deobfuscation pass: 0
- Remaining `_0xNNNN`-style identifiers: 0
- JavaScript syntax checks: all 28 passed `node --check`

The transformation decoded statically resolvable string-table calls, removed identifiable decoder/rotation scaffolding, simplified constant branches, reconstructed recognized flattened loops, renamed scoped obfuscated identifiers, and removed recognized standalone anti-debug blocks. The `plugins/mention.js` file had three recognized top-level anti-debug blocks removed.

## Preservation

All non-JavaScript project files were copied from the supplied archive without modification, including `package.json`, deployment files, Dockerfile, configuration, and language JSON files.

## Limitations

The obfuscator does not retain the original developer-chosen variable names. Replacements are inferred readable names, not a recovery of the author's exact source identifiers. Some helper-object property keys remain as generated short keys where renaming them safely could not be established. The project was syntax-checked, but a full runtime/integration test was not run because the project dependencies and external service configuration are not installed in this environment.
