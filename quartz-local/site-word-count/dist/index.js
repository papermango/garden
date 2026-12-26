const WORD_PATTERN = /[\p{L}\p{N}]+(?:['’-][\p{L}\p{N}]+)*/gu

function countWords(text) {
  if (typeof text !== "string") {
    return 0
  }

  return [...text.matchAll(WORD_PATTERN)].length
}

const SKIPPED_TAGS = new Set(["code", "pre", "script", "style", "svg", "math", "textarea"])

function hasSkippedClass(node) {
  const className = node.properties?.className
  return Array.isArray(className) && className.includes("katex")
}

function countTreeWords(node) {
  if (!node) return 0

  if (node.type === "text") {
    return countWords(node.value)
  }

  if (node.type === "element") {
    if (SKIPPED_TAGS.has(node.tagName) || hasSkippedClass(node)) {
      return 0
    }
  }

  if (node.type !== "root" && node.type !== "element") {
    return 0
  }

  return node.children?.reduce((total, child) => total + countTreeWords(child), 0) ?? 0
}

const WordCount = () => ({
  name: "WordCount",
  htmlPlugins() {
    return [
      () => {
        return (tree, file) => {
          const title = file.data?.frontmatter?.title
          file.data.wordCount = countTreeWords(tree) + countWords(String(title ?? ""))
        }
      },
    ]
  },
})

export { WordCount, countTreeWords, countWords }
