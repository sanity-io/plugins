# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [1.4.1] - 2026-07-26

### Added

- Feature: Added OKLCH color space support (`oklch` output string and schema field).
- Added `oklch` conversion utility (`hexToOklch`) supporting standard CSS OKLCH format and alpha channel transparency.
- Updated `ValueOutputs` UI component to display OKLCH values with one-click copy support.
- Updated `colorType` schema with `oklch` field.
- Added comprehensive Vitest tests for `hexToOklch`.
- Updated package keywords, description, and documentation.

## [1.4.0] - 2026-07-05

### Added

- Feature: Added opacity/alpha channel support via `enableAlpha` configuration option.
- When `enableAlpha` is true, colors are saved as 8-digit hex codes.
- Added ESLint configuration extending the official `@sanity/eslint-config-studio` rules.
- Added package scripts `npm run lint` and `npm run lint:fix` for style and error verification.
- Integrated ESLint checking into the CI workflow (`ci.yml`) and `lefthook` pre-push git hook.

### Changed

- Modularized inputs into `ColorPickerInputs` for better code splitting.
- Switched range sliders to input text boxes for Alpha/Angle to improve layout.

## [1.3.1] - 2026-06-25

### Changed

- Updated `README.md` compatibility badges to reflect correct Sanity Studio (v3, v4, v5, v6) and Node.js (22, 24, 26) support.
- Updated `README.md` License section to explicitly reflect standard MIT License.
- Bumped version to explicitly invalidate package manager cache and ensure fresh TypeScript definitions.

## [1.3.0] - 2026-06-25

### Added

- Added `disablePresets` and `disableCopyValues` plugin configuration options to hide the presets and copy values UI sections globally or per-field.
- Documented new configuration options in README.md.
- Added comprehensive Vitest tests for the new `resolveOption` utility.

### Changed

- Improved NPM package SEO with optimized description and expanded keywords based on official plugin standards.
- Updated project license to standard MIT License.

## [1.2.1] - 2026-06-24

### Fixed

- Fixed visual bug with active preset color selection highlighting.
- Modularized `ColorInput` component into smaller subcomponents (`Presets`, `Preview`, `ValueOutputs`) for better maintainability.
- Enforced strict type safety across components.
- Fixed and updated Vitest test cases to support modularized components.
- Updated GitHub Actions CI workflow.

## [1.2.0] - 2026-06-20

### Added

- Feature: Added full gradient support (`linear-gradient`) alongside solid colors.
- Added new utility functions for color conversion (`hexToHsl`, `hexToRgba`, etc.).
- Added new curated color presets including gradient examples.

### Changed

- Chore: Rebranded package to `sanity-plugin-color-input` for public NPM release.

## [1.1.0] - 2026-05-15

### Changed

- Docs: Updated compatibility to officially support Sanity Studio v3, v4, and v5.
- Fix: Updated Sanity peer dependencies to include v5.
- Cleanup unused configuration files.

## [1.0.0] - 2026-02-28

### Added

- Initial release of the `sanity-color-picker` plugin for Sanity Studio v3.
- Visual dynamic color picker input replacing the standard input field.
- Returns comprehensive structural object containing `hex`, `rgba`, and `hsl` keys smoothly.
- Beautiful UI built tightly using `@sanity/ui` for a native integrated feel.
- One-click 'copy to clipboard' utilities built-in for all color formats.
- Complete support for Custom Preset overrides through the `options.colors` field property.
- Included 20 Material Design default colors out of the box.
- Built-in dynamic text accessibility color contrast calculator to properly display picker overlay text.
