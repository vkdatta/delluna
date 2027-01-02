export const name="chair-fireplace-fill";
export const id="dl_c4d1c6c39098200c23fd";
export const url=new URL("../icons/smart-home/doors-windows-furniture/chair-fireplace/chair-fireplace-fill.svg?v=08277bed82a7587f53aee585c4c7e5f135492b356a82c9a9a17faacea1ac6ccb",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
