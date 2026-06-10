# Lullaboo.ca Site Migration Plan

## Overview

**Source:** https://lullaboo.ca
**Target:** AEM Edge Delivery Services
**Mode:** Site-wide URL List Migration (via sitemap)
**Project Type:** doc (Document-based Authoring)

## Discovery Summary

- **URLs discovered:** 135 pages (via sitemap_index.xml)
- **Templates identified:** 7
- **Sitemap location:** /sitemap_index.xml

## Templates

| Template | URL Count | Description |
|----------|-----------|-------------|
| homepage | 1 | Site homepage with hero, locations, key sections |
| location-page | 18 | Daycare/campus location pages |
| program-page | 4 | Program detail pages (infant, toddler, preschool, etc.) |
| blog-article | 87 | Blog articles |
| info-page | 18 | About, careers, FAQ, contact, etc. |
| form-page | 3 | Feedback and application forms |
| landing-page | 4 | Campaign and seasonal landing pages |

## Migration Workflow

### Checklist

- [x] 1. Initialize migration plan
- [x] 2. Project setup (detect doc/da/xwalk type, configure block library)
- [x] 3. Site analysis (URL discovery + template grouping)
- [ ] 4. Page analysis — analyze a representative page from each template
  - [ ] homepage → https://lullaboo.ca/
  - [ ] location-page → https://lullaboo.ca/oshawa-campus/
  - [ ] program-page → https://lullaboo.ca/infant-daycare/
  - [ ] blog-article → https://lullaboo.ca/blooming-spring-flower-craft/
  - [ ] info-page → https://lullaboo.ca/about-us/
  - [ ] form-page → https://lullaboo.ca/feedback/
  - [ ] landing-page → https://lullaboo.ca/summer-camp-landing-page/
- [ ] 5. Block mapping — populate DOM selectors in page-templates.json for each template
- [ ] 6. Import infrastructure — generate parsers and section transformers
- [ ] 7. Generate import scripts — one per template
- [ ] 8. Content import — run import scripts to produce content/*.plain.html files
- [ ] 9. Verify rendering and report

## Artifacts to Be Generated

- `.migration/project.json` ✅ (already created)
- `migration-work/migration-plan.md` ✅
- `migration-work/url-discovery/urls-all.json` ✅
- `tools/importer/page-templates.json` ✅ (skeleton with empty blocks[])
- `migration-work/authoring-analysis.json` (per template)
- `migration-work/cleaned.html` (per template)
- `tools/importer/parsers/*.js` (per block variant)
- `tools/importer/transformers/*.js` (cleanup + sections)
- `tools/importer/import-<template>.js` (one per template)
- `tools/importer/urls-<template>.txt` (URL lists per template)
- `content/**/*.plain.html` (135 imported pages)
- `tools/importer/reports/*.xlsx` (import reports)

## Decisions / Assumptions

- Existing migration artifacts from prior Canon migration were cleared at the start of this run.
- Form pages use the standard Form block (no variants).
- Each template's representative page is analyzed once; the resulting block variants are reused across all sibling URLs.
- Content import runs per-template (7 batches), targeting all URLs in each template.

## Notes

- Execution requires **Execute mode**. Plan mode is read-only and cannot run page analysis, generate parsers, or import content.
- Estimated time for full execution: significant (each template requires page analysis, block variant creation, parser generation, and content import for all URLs in that group).
- I can scope down on request (e.g., homepage + one template only) before executing.
