import assert from "node:assert/strict"
import { test } from "node:test"
import { countTreeWords, countWords, WordCount } from "./index.js"
import { SiteWordCount } from "./components/index.js"

test("counts word-like runs while joining apostrophes and hyphens", () => {
  assert.equal(countWords("It’s coffee-time."), 2)
  assert.equal(countWords("I have 3D printers."), 4)
  assert.equal(countWords(""), 0)
  assert.equal(countWords(null), 0)
})

test("counts prose but skips code and generated markup", () => {
  const tree = {
    type: "root",
    children: [
      {
        type: "element",
        tagName: "p",
        properties: {},
        children: [{ type: "text", value: "Two visible words." }],
      },
      {
        type: "element",
        tagName: "pre",
        properties: {},
        children: [
          {
            type: "element",
            tagName: "code",
            properties: {},
            children: [{ type: "text", value: "many code words here" }],
          },
        ],
      },
      {
        type: "element",
        tagName: "span",
        properties: { className: ["katex"] },
        children: [{ type: "text", value: "math tokens" }],
      },
    ],
  }

  assert.equal(countTreeWords(tree), 3)
})

test("adds title words to the page count", () => {
  const tree = {
    type: "root",
    children: [
      {
        type: "element",
        tagName: "p",
        properties: {},
        children: [{ type: "text", value: "Three visible words." }],
      },
    ],
  }
  const file = { data: { frontmatter: { title: "Coffee notes" } } }
  const plugin = WordCount().htmlPlugins()[0]()

  plugin(tree, file)

  assert.equal(file.data.wordCount, 5)
})

test("uses the configured suffix", () => {
  const props = {
    allFiles: [{ wordCount: 5372 }],
    cfg: { locale: "en-US" },
  }

  const defaultElement = SiteWordCount()(props)
  assert.equal(defaultElement.props.children, "5,372 words")

  const configuredElement = SiteWordCount({ suffix: "thoughts" })(props)
  assert.equal(configuredElement.props.children, "5,372 thoughts")
  assert.equal(configuredElement.props["aria-label"], "Total thoughts across published pages")
})
