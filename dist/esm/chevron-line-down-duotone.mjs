export const name="chevron-line-down-duotone";
export const id="dl_b6e31eb15a5b4d25b3f2";
export const url=new URL("../icons/delluna-arrows-chevrons/chevron-line-down/chevron-line-down-duotone.svg?v=4f25f0a9d1ec97eb857a26227ad02eeb4d3b998bae5a2dcc1799110ce6454547",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
