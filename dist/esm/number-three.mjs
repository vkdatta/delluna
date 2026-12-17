export const name="number-three";
export const id="dl_006ed3b6eeb444699ba6";
export const url=new URL("../icons/math/numbers/number-three/number-three.svg?v=b9259924065d6870b952dc55c2e7e435375c6eb9670c815bc8781a3dc76d782e",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
