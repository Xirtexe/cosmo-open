# Cosmo source readability reconstruction

## Changes made

- Decoded JavaScript string tables and removed obfuscation bootstrap and self-defending wrappers from reconstructed source files.
- Replaced generated identifiers with descriptive names using syntax-tree and scope-aware analysis, plus project-specific function and parameter naming.
- Inlined safe helper-object indirections, including the large helper map in `lib/functions/xenos.js`. Mutable object properties are not inlined when they are assignment or update targets.
- Simplified safe static bracket access and redundant syntax.
- Reformatted JavaScript into readable multi-line source with consistent indentation.
- Preserved the original package/configuration files, language JSON, Dockerfile, and deployment descriptors.

## Validation

- All 28 JavaScript files passed `node --check`.
- No `_0x...` hexadecimal obfuscator identifiers remain in JavaScript files.
- Original JavaScript file coverage: 28 of 28.
- ZIP integrity validation passed.

## Limitations

This is a readable source reconstruction, not recovery of the original author's exact source. Obfuscation removed the original names, so replacements are inferred from usage and context. Some generic names may remain where the intended meaning is ambiguous. Syntax validation does not prove runtime equivalence; run the project's tests and exercise integrations with dependencies and credentials configured before deployment.
