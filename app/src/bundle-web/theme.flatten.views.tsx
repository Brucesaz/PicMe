/* eslint-disable */
import loadable from '@loadable/component'; 


const ThemeFlattenBlockSiteBackgroundBlock = loadable(() => import(/* webpackChunkName: "boot" */ '@metafox/theme-flatten/blocks/SiteBackgroundBlock')); 

// export 
export const views = {
  "theme-flatten.block.SiteBackgroundBlock": ThemeFlattenBlockSiteBackgroundBlock
};
// inject to config
export default function injector(config: any) {
    config.views=views;
}
