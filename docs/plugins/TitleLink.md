---
title: TitleLink
description: Makes the article title copy the page permalink.
tags:
  - plugin/component
enabled: true
required: false
---

This plugin replaces the default article title with a clickable title. Clicking the title copies the page permalink, and a small link icon fades in on hover or keyboard focus as a visual cue.

> [!note]
> For information on how to add, remove or configure plugins, see the [[configuration#Plugins|Configuration]] page.

## How it works

- If the page has a `permalink` in frontmatter, the plugin builds the shareable URL from it and the configured site base URL.
- If there is no permalink, it falls back to the current page URL.
- The whole title is the interactive element, not just the icon.
- The icon is purely decorative and fades in on hover or keyboard focus.
- The copied URL is the page permalink, not the slug used internally by Quartz.

## Using it

Disable the built-in `article-title` plugin and enable `title-link` with a `beforeBody` layout position:

```yaml
- source: "@quartz-community/article-title"
  enabled: false

- source: "./quartz-local/title-link"
  enabled: true
  layout:
    position: beforeBody
    priority: 10
```

The local plugin lives in `quartz-local/title-link`.
