import { h } from "preact"
import { Graph } from "@quartz-community/graph/components"

const navigationScript = `
;(() => {
  function setExplorerOpen(explorer, open) {
    explorer.classList.toggle('collapsed', !open)
    explorer.toggleAttribute('data-navbar-open', open)
    explorer.setAttribute('aria-expanded', String(open))
    const trigger = explorer.querySelector('.desktop-explorer')
    const panel = explorer.querySelector('.explorer-content')
    trigger.setAttribute('aria-expanded', String(open))
    trigger.setAttribute('aria-controls', panel.id)
    panel.setAttribute('aria-expanded', String(open))
    panel.inert = !open
    document.documentElement.classList.remove('mobile-no-scroll')
  }

  function initializeNavigation() {
    for (const explorer of document.querySelectorAll('.page-header header .explorer')) {
      setExplorerOpen(explorer, false)
    }
    for (const title of document.querySelectorAll('.page-header .toc-header h3')) {
      title.textContent = 'On this page'
    }
  }

  document.addEventListener('click', (event) => {
    const explorer = event.target.closest('.page-header header .explorer')
    const trigger = event.target.closest('.desktop-explorer')
    if (explorer && trigger) {
      // The upstream trigger assumes a mobile sidebar and locks page scrolling.
      event.stopPropagation()
      setExplorerOpen(explorer, !explorer.hasAttribute('data-navbar-open'))
      return
    }
    for (const open of document.querySelectorAll('.explorer[data-navbar-open]')) {
      if (!open.contains(event.target) || event.target.closest('.explorer-content a')) {
        setExplorerOpen(open, false)
      }
    }
  }, true)

  document.addEventListener('keydown', (event) => {
    if (event.key !== 'Escape') return
    const explorer = document.querySelector('.explorer[data-navbar-open]')
    if (explorer) {
      setExplorerOpen(explorer, false)
      explorer.querySelector('.desktop-explorer').focus()
    }
  })

  document.addEventListener('nav', initializeNavigation)
  document.addEventListener('render', initializeNavigation)
  document.addEventListener('prenav', () => {
    for (const open of document.querySelectorAll('.explorer[data-navbar-open]')) {
      setExplorerOpen(open, false)
    }
  })
  initializeNavigation()
})()
`

export const NavigationGraph = (options) => {
  const CommunityGraph = Graph(options)
  const NavigationGraphComponent = (props) => {
    const graph = CommunityGraph(props)
    const [, , globalGraph] = graph.props.children
    return h(
      "div",
      { class: "graph navigation-graph" },
      h(
        "div",
        { class: "graph-outer" },
        h(
          "button",
          { class: "global-graph-icon", type: "button", "aria-label": "Global graph" },
          "Graph",
        ),
      ),
      globalGraph,
    )
  }
  NavigationGraphComponent.css = CommunityGraph.css
  NavigationGraphComponent.afterDOMLoaded = CommunityGraph.afterDOMLoaded + navigationScript
  return NavigationGraphComponent
}
