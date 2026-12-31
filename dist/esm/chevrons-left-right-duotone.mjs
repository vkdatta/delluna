export const name="chevrons-left-right-duotone";
export const id="dl_dc1d02ad29834ec7bcab";
export const url=new URL("../icons/delluna-arrows-chevrons/chevrons-left-right/chevrons-left-right-duotone.svg?v=0c3dfe54d7200e9cbc027c408ab02d73db9a0984b5d1213c06c822e2fbfbf197",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
