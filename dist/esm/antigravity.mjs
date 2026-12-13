export const name="antigravity";
export const id="dl_3e4ce97cb3b447c936f8";
export const url=new URL("../icons/nature/space-landscape-fire/antigravity/antigravity.svg?v=8680b8914b732e04d2dd81b8df7072e581114718217cb5a7bf28eb8d1f7058dd",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
