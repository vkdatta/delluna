export const name="headlights-thin";
export const id="dl_458222106c194befb7d5";
export const url=new URL("../icons/transport/cars-road/headlights/headlights-thin.svg?v=8f4a309219a3677a7fb161e7eaa4efc5711305b9fada4794bd914352201b857f",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
