export const name="two_pager";
export const id="dl_183b413de512377c5047";
export const url=new URL("../icons/files-storage/documents-notes/two_pager/two_pager.svg?v=4849a4c26953fa1040dc7ed19d32e23fdb5d8a5316c5bde514e22e18ee1917ed",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
