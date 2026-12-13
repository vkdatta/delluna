export const name="number-circle-three";
export const id="dl_6240562f22534a45a485";
export const url=new URL("../icons/math/numbers/number-circle-three/number-circle-three.svg?v=1e5aa7891b9e48f37362f8776461cd9eb03e5843084ad611ae4f63d11c90b096",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
