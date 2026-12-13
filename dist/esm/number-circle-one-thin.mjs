export const name="number-circle-one-thin";
export const id="dl_54c9839280eb4b73bc23";
export const url=new URL("../icons/math/numbers/number-circle-one/number-circle-one-thin.svg?v=0260ed630b7424d98200680174752c6c7d59b07d69c4f67cd3d361253b6be913",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
