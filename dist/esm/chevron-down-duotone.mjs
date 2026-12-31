export const name="chevron-down-duotone";
export const id="dl_6a65b8fc21c3434a9b2d";
export const url=new URL("../icons/delluna-arrows-chevrons/chevron-down/chevron-down-duotone.svg?v=2172d726ab7a819a94c3148746ff8b7c63fd7a7449779d01c0e2f336af42ddc2",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
