export const name="plug-connect";
export const id="dl_de4ead0869759c7dbf8e";
export const url=new URL("../icons/tools-energy/power-electricity/plug-connect/plug-connect.svg?v=056d86910bf8f3797b457fbde22dcf3bc3a709493517b0bc20191dbdc04ffb3e",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
