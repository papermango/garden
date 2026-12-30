import assert from "node:assert/strict"
import { test } from "node:test"
import { h } from "preact"
import { render } from "preact-render-to-string"
import { NavigationGraph } from "./index.js"

test("renders a global graph trigger without an inline graph", () => {
  const Component = NavigationGraph({ globalGraph: { showTags: false } })
  const html = render(h(Component, { cfg: { locale: "en-US" } }))

  assert.match(html, /class="global-graph-icon"/)
  assert.match(html, /class="global-graph-container"/)
  assert.match(html, /showTags(?:&quot;|&#34;):false/)
  assert.doesNotMatch(html, /class="graph-container"/)
  assert.ok(Component.afterDOMLoaded.includes("data-navbar-open"))
})
