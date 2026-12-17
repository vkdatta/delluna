export const name="heart-break-fill";
export const id="dl_93e6de80f9e1445f8034";
export const url=new URL("../icons/symbols/ratings-favorites/heart-break/heart-break-fill.svg?v=09ef5651eb141e11fd7b5a31c0ce48275806c11e0e96922f0c49023f8cebd136",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
