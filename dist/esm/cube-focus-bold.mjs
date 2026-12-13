export const name="cube-focus-bold";
export const id="dl_48bca7037ea4443696a1";
export const url=new URL("../icons/shapes/basic-shapes/cube-focus/cube-focus-bold.svg?v=bc90b4e46155b87ddd5f9367c7ecb05d193725c8f0c1b021d552073b3df411ad",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
