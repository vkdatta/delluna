export const name="published-with-changes";
export const id="dl_6c52e9f97af16df13519";
export const url=new URL("../icons/files-storage/transfer-archive/published-with-changes/published-with-changes.svg?v=14f39b1a372f243b5390547dda23d5e40127de32e9ed7a43087c9e6ee342a912",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
