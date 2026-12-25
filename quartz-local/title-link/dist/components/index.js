import { h } from "preact"

function buildPermalinkUrl(permalink, baseUrl) {
  if (!permalink) return ""
  try {
    return new URL(permalink, baseUrl ? `https://${baseUrl}` : undefined).toString()
  } catch {
    return ""
  }
}

const TitleLinkComponent = ({ fileData, cfg, displayClass }) => {
  const title = fileData?.frontmatter?.title
  if (!title) return null

  const permalink = String(fileData?.frontmatter?.permalink ?? "")
  const url = buildPermalinkUrl(permalink, cfg?.baseUrl)
  const className = [displayClass, "article-title", "title-copy-link"]
    .filter(Boolean)
    .join(" ")

  return h(
    "h1",
    {
      class: className,
      role: "button",
      tabindex: 0,
      "aria-label": `${title} (copy link)`,
      "data-url": url,
    },
    title,
    h(
      "svg",
      {
        class: "title-copy-icon",
        viewBox: "0 0 24 24",
        "aria-hidden": "true",
        focusable: "false",
      },
      h("path", {
        d: "M6 11h2v2H6a2 2 0 0 1 0-4h3V7H6a4 4 0 0 0 0 8h2v-2H6a2 2 0 0 1 0-4Zm12 0h-2v2h2a2 2 0 0 1 0 4h-3v2h3a4 4 0 0 0 0-8Zm-8 6h4V7H10v10Z",
      }),
    ),
  )
}

TitleLinkComponent.css = `
.article-title {
  position: relative;
  margin: 2rem 0 0 0;
}

.article-title.title-copy-link {
  cursor: pointer;
}

.article-title.title-copy-link .title-copy-icon {
  position: absolute;
  right: 0.25rem;
  top: 0.15em;
  width: 0.8em;
  height: 0.8em;
  opacity: 0;
  transition: opacity 0.2s ease;
  pointer-events: none;
  color: currentColor;
  fill: currentColor;
}

.article-title.title-copy-link:hover .title-copy-icon,
.article-title.title-copy-link:focus-visible .title-copy-icon {
  opacity: 1;
}
`

TitleLinkComponent.afterDOMLoaded = `
const titleCopyTargets = () =>
  document.querySelectorAll('.article-title.title-copy-link')

const copyTitleLink = async (target) => {
  const url = target.dataset.url || window.location.href
  try {
    await navigator.clipboard.writeText(url)
    target.dataset.copied = 'true'
    setTimeout(() => target.removeAttribute('data-copied'), 1500)
  } catch {}
}

document.addEventListener('click', (event) => {
  const target = event.target.closest('.article-title.title-copy-link')
  if (!target) return
  event.preventDefault()
  copyTitleLink(target)
})

document.addEventListener('keydown', (event) => {
  if (event.key !== 'Enter' && event.key !== ' ') return
  const target = event.target.closest('.article-title.title-copy-link')
  if (!target) return
  event.preventDefault()
  copyTitleLink(target)
})
`

const TitleLink = () => TitleLinkComponent

export { TitleLink }
