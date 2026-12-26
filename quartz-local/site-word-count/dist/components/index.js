import { h } from "preact"

const SiteWordCount = (opts) => {
  const suffix = opts?.suffix ?? "words"

  const Component = ({ allFiles, cfg, displayClass }) => {
    const totalWords = allFiles?.reduce(
      (total, fileData) =>
        total + (typeof fileData?.wordCount === "number" ? fileData.wordCount : 0),
      0,
    )

    if (!totalWords) {
      return null
    }

    const formatter = new Intl.NumberFormat(cfg?.locale ?? "en-US")
    const classes = ["site-word-count", displayClass].filter(Boolean).join(" ")

    return h(
      "p",
      {
        class: classes,
        "aria-label": `Total ${suffix} across published pages`,
        title: `Total ${suffix} across published pages`,
      },
      `${formatter.format(totalWords)} ${suffix}`,
    )
  }

  Component.css = `
.site-word-count {
  font-size: 0.8rem;
  color: var(--gray);
  margin: 0 0 1.5rem;
}
`

  return Component
}

export { SiteWordCount }
