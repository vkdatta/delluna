export const name="chevrons-left-fill";
export const id="dl_d2cf0a1d25de4a93b495";
export const url=new URL("../icons/delluna-arrows-chevrons/chevrons-left/chevrons-left-fill.svg?v=9a371282f6a17091040a6e2aa0ab37818379b85238b123b30584338cf3d21623",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
