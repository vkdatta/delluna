export const name="planet-bold";
export const id="dl_ec78b4af416c4a01bd43";
export const url=new URL("../icons/nature/space-landscape-fire/planet/planet-bold.svg?v=0e6431f1c39c9c1acd40a4614b57cf3f3e612e8fe2959b6881e5146342293e13",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
