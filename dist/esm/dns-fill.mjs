export const name="dns-fill";
export const id="dl_5137a5aa8d43d8bb265c";
export const url=new URL("../icons/files-storage/databases-drives/dns/dns-fill.svg?v=ad9c4d5032ba258946b6c9ea913d81d1aba2aaf99441415239967f55d174a919",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
