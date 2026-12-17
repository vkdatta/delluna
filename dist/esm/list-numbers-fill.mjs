export const name="list-numbers-fill";
export const id="dl_a0431a3d3d7648b681ee";
export const url=new URL("../icons/text-editing/lists/list-numbers/list-numbers-fill.svg?v=0e5c2c78efea6b9f5de6876d1a28ebfbce0c18aa5885be9b4bb69cd25dc26b74",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
