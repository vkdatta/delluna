export const name="filter-none";
export const id="dl_1b61d31185241624ab8d";
export const url=new URL("../icons/media/image-editing/filter-none/filter-none.svg?v=2f0e6ee1ee7d608c7d99fab80d0fff95dbc09947764eae79e88b1c49cee1f0e0",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
