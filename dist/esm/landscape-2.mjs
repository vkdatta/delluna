export const name="landscape-2";
export const id="dl_a3cf35582491dedee8ee";
export const url=new URL("../icons/nature/space-landscape-fire/landscape-2/landscape-2.svg?v=6ee0946e277a3387eaa735b349a8a4d39d24af9f4863e5e4589b92bfe4bc6f6c",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
