export const name="archive-fill";
export const id="dl_9fb8e48b72ff42a79d10";
export const url=new URL("../icons/files-storage/transfer-archive/archive/archive-fill.svg?v=a8df0d704e55ecc356f323f23e659c67ea271fe2036f30543d6f2534b7024339",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
