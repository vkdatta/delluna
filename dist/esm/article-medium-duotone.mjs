export const name="article-medium-duotone";
export const id="dl_6e22716310ca4a77a037";
export const url=new URL("../icons/files-storage/documents-notes/article-medium/article-medium-duotone.svg?v=013f87acd1d251d77b6f049d933f4ddd2a84be32bb8749a4f0777aadeeb7919c",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
