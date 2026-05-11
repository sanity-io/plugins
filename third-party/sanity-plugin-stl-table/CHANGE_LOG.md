# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [0.3.0] - 2026-05-11

### Added
- **Dual storage** — the plugin now saves both `stlString` (raw STL) and `stlParsed` (pre-parsed `SanityTable` as a JSON string) on every keystroke. Frontend consumers can call `JSON.parse(value.stlParsed)` instead of running the STL parser at request time, which eliminates the parsing cost on every page render.
- **Migration layer** — the custom input reads `stlParsed` first; if absent (documents created before v0.3.0), it falls back to `STL.parse(stlString)` automatically. No manual data migration needed.
- **Object-level custom input** — `TableInput` is now registered at the `stlTableBlock` object level rather than on the `stlString` field. This allows it to patch multiple fields (`stlString`, `stlParsed`, `caption`) in a single `PatchEvent`, which is atomic and avoids partial-save edge cases.
- **Caption field rendered inline** — the caption input is rendered directly inside `TableInput` using `@sanity/ui` components with proper path-based patching (`['caption']`), removing the dependency on Sanity's internal `renderField` plumbing.

### Changed
- `TableInputProps.value` type changed from `string` to `TableBlockValue` (`{ stlString?, stlParsed?, caption? }`).
- `onFocus` and `onBlur` are now optional in `TableInputProps` (Sanity does not guarantee them at object level).

### Migration Guide

No breaking changes for existing content. Existing documents with only `stlString` continue to work — the migration layer handles them transparently.

If you are reading table data on the frontend, update your component to prefer `stlParsed`:

```tsx
// Before (v0.2.x)
const tableData = STL.parse(value.stlString);

// After (v0.3.0) — faster, no parser at request time
const tableData = value.stlParsed
  ? JSON.parse(value.stlParsed)
  : STL.parse(value.stlString);
```

## [0.2.1] - 2026-02-24

### Added
- **cellType attribute support** for semantic header/data cell rendering
  - Cells can now specify `cellType="header"` or `cellType="data"` to control rendering
  - Allows body and footer cells to be rendered as header cells (`<th>`) when semantically appropriate
  - Header section cells automatically render as `<th>` by default (cellType is redundant there)
- Updated to `structured-table@^0.2.1` with full cellType parsing support
- Improved accessibility and semantic HTML structure

### Examples

**Using cellType in body rows:**

```
| Name {cellType=header} | Age | City |
| John Doe | 30 | New York |
| Jane Smith | 25 | Los Angeles |
```

**Row headers in data tables:**

```
[header]
Category | Quarter 1 | Quarter 2 | Quarter 3

[body]
Revenue {cellType=header} | $100K | $150K | $200K
Expenses {cellType=header} | $80K | $90K | $95K
```

### Preview 
![Preview for 0.2.1 version](./asset/preview-0-2-1.png)

### Migration Guide

No breaking changes. The `cellType` attribute is optional and backward compatible:
- Existing tables without `cellType` will continue to work as before
- Header section cells render as `<th>` automatically
- Body and footer cells render as `<td>` by default
- Add `cellType="header"` to body/footer cells when they represent row/column headers

## [0.2.0] - 2026-01-30

### Added
- **STL Editor** with live preview for intuitive table creation
- Support for multiple cell types:
  - Text cells (default)
  - Link cells with `[link href=...]` attribute
  - Button cells with `[button action=...]` attribute
- **Table attributes** support:
  - `colSpan` - Merge cells horizontally
  - `rowSpan` - Merge cells vertically
  - `align` - Text alignment (left, center, right)
- **Table sections**:
  - Header section (rows starting with `[header]`)
  - Body section (rows starting with `[body]`)
  - Footer section (rows starting with `[footer]`)
- **SSR friendly** - Works with server-side rendering
- **Sanity v3-v5 support** - Compatible with Sanity Studio v3, v4, and v5

### Dependencies
- `structured-table@^0.2.1` - Core STL parsing and rendering
- `react@>=18` - React 18 or higher
- `sanity@^3.0.0 || ^4.0.0 || ^5.0.0` - Sanity Studio v3, v4, or v5

### Example

```
[header]
Product {colSpan=2} | Price |

[body]
Laptop | Electronics | $999 |
Mouse | Accessories | $29 |

[footer]
Total {colSpan=2, align=center} | $1,028 |
```

### Preview
![Preview for 0.2.0 version](./asset/preview-0-2-0.png)

## [0.1.0] - 2025-12-17 (Legacy)

### Features
- Basic STL (Structured Table Language) support
- Text, link, and button cell types
- Basic attributes: `colSpan`, `rowSpan`, `align`
- No `cellType` attribute support

### Limitations
- Body and footer cells could not be rendered as `<th>` elements
- Limited semantic HTML capabilities

---

## Links

- [GitHub Repository](https://github.com/ameghcoder/sanity-plugin-stl-table)
- [NPM Package](https://www.npmjs.com/package/sanity-plugin-stl-table)
- [STL Playground](https://stl-table.vercel.app/playground)
- [Structured Table Language](https://github.com/ameghcoder/structured-table)
- [Documentation](https://stl-table.vercel.app/docs)

## Support

For issues, questions, or contributions, please visit our [GitHub Issues](https://github.com/ameghcoder/sanity-plugin-stl-table/issues).