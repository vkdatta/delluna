export const name="chevron-line-down-light";
export const id="dl_bdd66574283b43468a44";
export const url=new URL("../icons/delluna-chevrons-6-weights/chevron-line-down/chevron-line-down-light.svg?v=216332cb1d47e9133d69d3f1a393d795b21e5c03429e782810d81d0376f9d2fd",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
