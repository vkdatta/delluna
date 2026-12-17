export const name="archive-lucide";
export const id="dl_cc17b59a554a4470abe9";
export const url=new URL("../icons/files-storage/transfer-archive/archive-lucide/archive-lucide.svg?v=d4898007e47f682f81c8bf1d77eb5deb7ca4952b66f55cc90a469454f83bb722",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
