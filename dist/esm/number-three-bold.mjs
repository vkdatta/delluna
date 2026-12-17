export const name="number-three-bold";
export const id="dl_b1e59941997f4c579986";
export const url=new URL("../icons/math/numbers/number-three/number-three-bold.svg?v=fe1c41422314ea40628e5e94ce33f3b3130d6a982c43a8e877f77ae56307245a",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
