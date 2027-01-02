export const name="antigravity";
export const id="dl_3e4ce97cb3b447c936f8";
export const url=new URL("../icons/nature/space-landscape-fire/antigravity/antigravity.svg?v=84454b5ee7b3e0b17cddd00316b04b39fed9b1b4faa4a220e76b9f42da96b85c",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
