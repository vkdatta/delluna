export const name="import_contacts";
export const id="dl_469f18dbaca37698330f";
export const url=new URL("../icons/files-storage/transfer-archive/import_contacts/import_contacts.svg?v=b8c0f326f6346f12d7026a91b5b71aad3ee88a8b88a63fb47710eb01776d2bd6",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
