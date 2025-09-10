/* eslint-disable */
import loadable from '@loadable/component'; 


/* export themeSnippets */

const Fonts = loadable(() => import( '@metafox/layout/snippets/theme.fonts.editor'));

const Palette = loadable(() => import( '@metafox/layout/snippets/theme.palette.editor'));

const Shape = loadable(() => import( '@metafox/layout/snippets/theme.shape.editor'));

const Typo = loadable(() => import( '@metafox/layout/snippets/theme.typography.editor')); 
   const themeSnippets = [
  {
    "name": "fonts",
    "title": "layout_fonts",
    "component": Fonts
  },
  {
    "name": "palette",
    "title": "layout_color_palette",
    "component": Palette
  },
  {
    "name": "shape",
    "title": "layout_shape",
    "component": Shape
  },
  {
    "name": "typo",
    "title": "layout_typography",
    "component": Typo
  }
];

export default themeSnippets;

