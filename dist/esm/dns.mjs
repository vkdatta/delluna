export const name="dns";
export const id="dl_370f9d48bb586bccb225";
export const url=new URL("../icons/files-storage/databases-drives/dns/dns.svg?v=90c474dd178c2750d02e98ed179cd95d6c2f0932d0022699dda558dcc4b77c70",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
