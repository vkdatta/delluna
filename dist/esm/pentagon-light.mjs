export const name="pentagon-light";
export const id="dl_782d200c2bc847c09678";
export const url=new URL("../icons/shapes/basic-shapes/pentagon/pentagon-light.svg?v=9f13bfa0b08a3e11ed463023e0dca81ab0eff14cc65347acaa7c1406bb2abe22",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
