export const name="box-edit-fill";
export const id="dl_eef1b1659574de2a5adb";
export const url=new URL("../icons/ui/layout-panels/box-edit/box-edit-fill.svg?v=a0a1901bced7c947d661cc618b3de60e16e5135dffde61df544995c67e960e1c",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
