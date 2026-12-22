export const name="power-light";
export const id="dl_a22f7f352e6d4cb3af89";
export const url=new URL("../icons/tools-energy/power-electricity/power/power-light.svg?v=466a85bef679a06aaf24a1c7b44ea5b7c545966216b30c5ccb4f1325f2151968",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
