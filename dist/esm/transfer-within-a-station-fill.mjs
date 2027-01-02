export const name="transfer-within-a-station-fill";
export const id="dl_63dd7aa8c369fa7f9977";
export const url=new URL("../icons/transport/public-transit/transfer-within-a-station/transfer-within-a-station-fill.svg?v=d0acd370c1955dfc48d5d14cb7be26f84d6b175294b41b944d26fea3b95b8381",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
