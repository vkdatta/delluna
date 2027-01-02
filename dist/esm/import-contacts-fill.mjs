export const name="import-contacts-fill";
export const id="dl_57edc7b68dd2d776fcff";
export const url=new URL("../icons/files-storage/transfer-archive/import-contacts/import-contacts-fill.svg?v=f8efea7ef24a0a5da882d84447201d72f2c8642d3e0a8a1ac6c76dba032cc467",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
