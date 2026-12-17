export const name="folder-closed";
export const id="dl_869289af8ff04af490c6";
export const url=new URL("../icons/files-storage/folders/folder-closed/folder-closed.svg?v=c06fa27e7ee46b951d93a08852e1205e2602076231adcb5fb751f7a5c0e6ba93",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
