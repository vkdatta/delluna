export const name="heat-fill";
export const id="dl_626814f560202b7b5a4f";
export const url=new URL("../icons/smart-home/climate-hvac/heat/heat-fill.svg?v=dddfdcdaf523ea4a93edcf3be26901b470a9151ad8e48ef0531968b6300d362a",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
