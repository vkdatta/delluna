export const name="rss-bold";
export const id="dl_5cd6c12c16fa47c1bd55";
export const url=new URL("../icons/mobile/connectivity/rss/rss-bold.svg?v=95bf90269c7cf4f51efb34c1e21f963ffec9d600ac11ef6d79e11ee777c4e366",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
