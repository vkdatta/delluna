export const name="arrow-square-up-right-duotone";
export const id="dl_756d50f7b9dc430b9207";
export const url=new URL("../icons/arrows/in-circle-square/arrow-square-up-right/arrow-square-up-right-duotone.svg?v=7c5651dbe8ccc7719469b307e1fcc94229c233ffdc27a0085c61edeb55e34b6a",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
