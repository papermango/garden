# Design

## Layout

Use Quartz's existing full-width page frame for content, folder and tag pages. Move the site title and toolbar components into the header position in `quartz.config.yaml`. Keep the special-purpose canvas, bases and 404 layouts appropriate to their content. Use scoped rules in `quartz/styles/custom.scss` to give the reading frame one column with a maximum reading width of `80ch` based on the body font, responsive gutters and a horizontal navbar. On narrow screens the title and controls may wrap onto two rows.

## Navigation

- Place the page title first, followed by Explore, Search, Graph, and dark mode. Disable the reader-mode plugin because the reading layout makes its separate mode unnecessary. Keep the existing home link and Search behavior.
- Reuse the Explorer's tree and folder state. Render it on all normal reading pages, start collapsed, and position the tree as a scrollable panel anchored beneath its trigger. Use the same labelled trigger on mobile and desktop. Handle Escape, outside clicks and navigation to close the panel, and synchronize the trigger's expanded state. Scope CSS to prevent the default mobile full-screen slide-out and scroll lock.
- Reuse the Graph component's global modal and keyboard shortcut. Use a local `navigation-graph` component to retain the upstream modal and script, render a labelled navbar button and omit the local canvas, and verify that the global graph still draws correctly. Preserve the graph settings, including hidden tags.
- Move the table of contents to `beforeBody` after the metadata. Set the plugin's `collapseByDefault` to true and `minEntries` to 1, which renders a table only when there are at least two eligible headings. Label it 'On this page' through a small local presentation adjustment. Use its existing heading anchors and folding behavior.
- Move backlinks to `afterBody` on content pages. Keep the existing footer and home-page count.

## Implementation

Use Quartz 5, its installed community plugins, Preact, SCSS and a small browser script for disclosure behavior. Existing content index data, URLs, styles and theme state stay in use. No new npm dependencies are needed.

Modify `quartz.config.yaml` and `quartz/styles/custom.scss`. If component markup or lifecycle adjustments are needed, add a local component under `quartz-local` using the repository's existing local plugin pattern. Register any frame changes through Quartz's existing frame mechanism. Do not modify installed packages in `node_modules`. Use `nav` and `prenav` events with Quartz cleanup registration where needed so SPA navigation does not leave stale handlers or open panels.

## Build and verification

1. Configure the frame and component placements, then verify the generated page structure.
2. Style the reading column, navbar and footer across the existing mobile and desktop breakpoints.
3. Adapt the Explorer, graph trigger and table of contents interactions.
4. Run `npx tsc --noEmit`, `npm test` and focused Prettier checks on changed code files from the garden directory.
5. Start a fresh preview with `npx quartz build --serve`. Check the home page, long and short notes, folders and tags in desktop and mobile views. Exercise Explorer, search, graph, theme, backlinks, heading navigation and SPA transitions.

The Explorer's mobile stylesheet and the graph's local canvas sizing need particular attention. Verify that the modal works when the local graph is hidden and keyboard interaction remains usable. Keep the changes on `feat/single-column-layout` through review.
