export const name="keep";
export const id="dl_a3d7a9761904115a79f8";
export const url=new URL("../icons/symbols/ratings-favorites/keep/keep.svg?v=f04b796dee7ec6af7bf228c3977e8dd37b15f9bc4baed23f52c3cf09eaf28dad",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
