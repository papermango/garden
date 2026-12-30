# Vision

## Intent

Make Parth's Garden a quiet reading site with one centered column and a compact navigation bar. Readers can still browse the note tree and explore connections when they want to.

## First runnable slice

- Center articles in a column with an approximately 80-character reading measure (three alphabets).
- Put the site title, Explore, Search, Graph and theme controls in the navbar.
- Open the Explorer in a dismissible panel beneath the navbar.
- Open the existing interactive global graph in a modal.
- Show a collapsed 'On this page' disclosure beneath metadata on notes with at least two eligible headings.
- Place backlinks below the article and retain the footer.
- Apply the structure on desktop and mobile.

## Scope

The work covers presentation and navigation only. Preserve published notes, article titles, URLs, metadata, links, theme fonts and colors.

## Definition of done

Regular notes, the home page, folders and tags render without sidebars. The navigation controls work on desktop and mobile, including after internal navigation. Long pages remain easy to read and short pages avoid an empty table of contents.

## Risks

The installed Explorer and Graph components assume a sidebar. Their rendering and interaction need to be adapted to the navbar without losing the existing folder tree or graph behavior.
