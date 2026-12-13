export const name="assignment_return-fill";
export const id="dl_ff582f3418bde2bd567d";
export const url=new URL("../icons/files-storage/documents-notes/assignment_return/assignment_return-fill.svg?v=e8c09a44b0ede8b08598f8455ca0a66a34c9ae98e7a75cc3df24b3790102e6af",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
