export const name="arrow-big-down-fill";
export const id="dl_010384fbf6ac4fe690fb";
export const url=new URL("../icons/delluna-arrows-6-weights/arrow-big-down/arrow-big-down-fill.svg?v=702d965b0ea9d57e9d68c47622b39a6ff5c43a27ab3c215c1ffe5e04437ddad5",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
