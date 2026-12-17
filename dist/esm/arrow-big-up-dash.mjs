export const name="arrow-big-up-dash";
export const id="dl_ce4ad41bb0c74ee08801";
export const url=new URL("../icons/arrows/block-arrows/arrow-big-up-dash/arrow-big-up-dash.svg?v=e3de5288431b5a5287eac23daf70ffb44b4b46e1601e53cd9e140c675a91b1fb",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
