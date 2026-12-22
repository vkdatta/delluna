export const name="pentagon-thin";
export const id="dl_a440e6f074d54a43a5f8";
export const url=new URL("../icons/shapes/basic-shapes/pentagon/pentagon-thin.svg?v=9a211735f6df69fbde3cdb26ac3610ec3ea67f10224a41ebb394a3f81cfc1f48",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
