# Build notes

The reading frame uses the built-in `full-width` template. Component placement lives in `quartz.config.yaml`, and the layout rules are in `quartz/styles/custom.scss`.

`quartz-local/navigation-graph` delegates graph rendering and modal behavior to the installed community Graph component. It retains the global graph element while omitting the local canvas, which avoids initializing a hidden WebGL canvas on each navigation. It also hosts the navbar disclosure script, which intercepts the Explorer's desktop trigger to avoid its original sidebar scroll lock. The upstream Explorer still builds the tree and maintains folder state.

If upgrading the community plugins, check the Graph's rendered children and modal class names, the Explorer's trigger and panel classes, and the table of contents markup. These are the integration points used by the local component and stylesheet.
