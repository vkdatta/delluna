export const name="nest-secure-alarm";
export const id="dl_0d54f4d747e69af0187d";
export const url=new URL("../icons/smart-home/nest-devices/nest-secure-alarm/nest-secure-alarm.svg?v=53a8f2e4eae070307b4e4423ec6c2fd8c9a9fd1138df9bde62c7de279b186970",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
