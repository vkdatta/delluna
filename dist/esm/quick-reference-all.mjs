export const name="quick-reference-all";
export const id="dl_4cf5e215e14876520bbc";
export const url=new URL("../icons/files-storage/documents-notes/quick-reference-all/quick-reference-all.svg?v=586a622c3ac9655ca3337389f385d0a58d5094cc9bd105eac92baac519d7b0c2",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
