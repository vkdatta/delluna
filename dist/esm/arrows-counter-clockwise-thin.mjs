export const name="arrows-counter-clockwise-thin";
export const id="dl_a4a4ba23b783405eb115";
export const url=new URL("../icons/arrows/swap-sync/arrows-counter-clockwise/arrows-counter-clockwise-thin.svg?v=a2ea2dfc6b37d0514f39df78a2824b5ee25125c9c103608c4c9275100a061d91",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
