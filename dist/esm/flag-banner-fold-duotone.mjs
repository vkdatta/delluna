export const name="flag-banner-fold-duotone";
export const id="dl_9881eb482d7b453f9947";
export const url=new URL("../icons/symbols/flags-signs/flag-banner-fold/flag-banner-fold-duotone.svg?v=41d3d44f94f247e80ca5c690fbcbb000be2dfc94f2ae95fb3cfcbb378894fd57",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
