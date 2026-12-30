export const name="chevron-down-duotone";
export const id="dl_6a65b8fc21c3434a9b2d";
export const url=new URL("../icons/delluna-chevrons-6-weights/chevron-down/chevron-down-duotone.svg?v=ba1db520c72e53805f2a84aa5499427aad7133e7868a985b585941a68a58761a",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
