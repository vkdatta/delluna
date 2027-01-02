export const name="content-copy-fill";
export const id="dl_63d30299082d26b3d923";
export const url=new URL("../icons/ui/actions/content-copy/content-copy-fill.svg?v=100274d034330d50e82a836c9ae1795999f3a84d4bfbc040d4aef4b70c2c669e",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
