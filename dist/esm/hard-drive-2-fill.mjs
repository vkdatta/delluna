export const name="hard-drive-2-fill";
export const id="dl_c2a57c29b2bfed868ffc";
export const url=new URL("../icons/files-storage/databases-drives/hard-drive-2/hard-drive-2-fill.svg?v=7d1cc58e1bafce437708780ffa4309ecf51bb50bcf876e49229112edd7d7ef89",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
