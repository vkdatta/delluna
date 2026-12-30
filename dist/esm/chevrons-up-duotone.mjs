export const name="chevrons-up-duotone";
export const id="dl_54c3254bba8344169ce0";
export const url=new URL("../icons/delluna-chevrons-6-weights/chevrons-up/chevrons-up-duotone.svg?v=0ebc98352381f4bf4ff79859ad47ff8679ffc0a505f081a48a45f9aba54b8b67",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
