export const name="arrow-line-down-left";
export const id="dl_50f2ec0f0d214ea1b303";
export const url=new URL("../icons/arrows/straight/arrow-line-down-left/arrow-line-down-left.svg?v=cf4e9ef24e9ad29505d37296e996e88dc3a8d3ae542504f7931db2409dc5976a",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
