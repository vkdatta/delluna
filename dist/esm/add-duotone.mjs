export const name="add-duotone";
export const id="dl_6bad5764881d436887fd";
export const url=new URL("../icons/math/operators/add/add-duotone.svg?v=b1954b1b0999195cdc1ee4bcb4503b168855058efc59d9a410898f03269449d7",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
