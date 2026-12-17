export const name="add_circle";
export const id="dl_63cb513a2e8f21406778";
export const url=new URL("../icons/math/operators/add_circle/add_circle.svg?v=568a9a892e93032d05cff2f0865c70a42b3bb1218d0f58e8673958d2bd2a893c",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
