export const name="chevrons-left-right-ellipsis-duotone";
export const id="dl_e9185c34d234475fa899";
export const url=new URL("../icons/delluna-chevrons-6-weights/chevrons-left-right-ellipsis/chevrons-left-right-ellipsis-duotone.svg?v=1ca9e615a913b8bd24ad88982465eb6ada06f5579c00651d7d093adca6ddfe92",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
