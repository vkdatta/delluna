export const name="nest-mini-fill";
export const id="dl_f39a520a91f73a11a00d";
export const url=new URL("../icons/smart-home/nest-devices/nest-mini/nest-mini-fill.svg?v=0f3615a3bfc014fba041ff8718c27915dd6868a895ae4a5b467de7d8e0de4057",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
