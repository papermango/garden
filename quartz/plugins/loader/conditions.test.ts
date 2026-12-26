import test from "node:test"
import assert from "node:assert"
import type { QuartzComponentProps } from "../../components/types"
import { getCondition } from "./conditions"

test("is-index matches only the root index page", () => {
  const isIndex = getCondition("is-index")
  assert.ok(isIndex)

  const propsForSlug = (slug: string) => ({ fileData: { slug } }) as QuartzComponentProps

  assert.strictEqual(isIndex(propsForSlug("index")), true)
  assert.strictEqual(isIndex(propsForSlug("notes/index")), false)
  assert.strictEqual(isIndex(propsForSlug("notes")), false)
})
