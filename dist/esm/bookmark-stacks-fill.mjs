export const name="bookmark-stacks-fill";
export const id="dl_6c9662320026e3482af8";
export const url=new URL("../icons/symbols/ratings-favorites/bookmark-stacks/bookmark-stacks-fill.svg?v=4d9a4b0780f0da96deebb275be68af6f2b47a0cf6cfa12ce6943076b25f63e08",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
