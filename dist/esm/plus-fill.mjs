export const name="plus-fill";
export const id="dl_606a8e8dd5ee47d9948e";
export const url=new URL("../icons/math/operators/plus/plus-fill.svg?v=64ef1a2c9f693a531ddb970a6c6e7c9dcd9bf36a58afec66ecb57355449ce3d2",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
