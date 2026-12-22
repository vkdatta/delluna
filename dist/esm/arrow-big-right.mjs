export const name="arrow-big-right";
export const id="dl_e0679ac153864315928c";
export const url=new URL("../icons/arrows/block-arrows/arrow-big-right/arrow-big-right.svg?v=b09d40df7a13f8ed12307e80436113dc5b778ce2563fab6b1c39ee14f1490069",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
