export const name="folder-simple-plus-duotone";
export const id="dl_ce9ac2779bea46a48e71";
export const url=new URL("../icons/files-storage/folders/folder-simple-plus/folder-simple-plus-duotone.svg?v=8a717a0bd92e51c03e968999a6d8fbd4ba5dc199f47f3596b64dfa7859bc709a",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
