export const name="arrow-big-right-bold";
export const id="dl_1c01bf0dc13441bd9b47";
export const url=new URL("../icons/delluna-arrows-6-weights/arrow-big-right/arrow-big-right-bold.svg?v=64129019c737a438219c23e9589fdffb0c4fb28de28eedf7011d41ee7060a65b",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
