export const name="laptop-duotone";
export const id="dl_5fea16139b95480bafad";
export const url=new URL("../icons/devices/computers/laptop/laptop-duotone.svg?v=bab36fb27f0ff542611a7ea52fdb5fe3df51a0cf65579f014985298d6b7b1123",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
