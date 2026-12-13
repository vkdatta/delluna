export const name="plus-circle-thin";
export const id="dl_a12178426ed34b67985b";
export const url=new URL("../icons/math/operators/plus-circle/plus-circle-thin.svg?v=ebb27d23439d4aa492ce969dd3ddb49b3676c4d2270c9b401d0bb213641c60f4",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
