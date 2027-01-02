export const name="deblur";
export const id="dl_59753292e2e8972c453a";
export const url=new URL("../icons/media/image-editing/deblur/deblur.svg?v=ea3b33855b4530022cb733b4694a1f04b4c429563d3db5569fbf18566a528462",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
