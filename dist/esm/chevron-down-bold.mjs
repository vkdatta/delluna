export const name="chevron-down-bold";
export const id="dl_22a1cabfc3f34812ae58";
export const url=new URL("../icons/delluna-arrows-chevrons/chevron-down/chevron-down-bold.svg?v=da8fd110d32cf916df832e9b823de40360a6fc5aec1282fe6613c8515d1068a0",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
