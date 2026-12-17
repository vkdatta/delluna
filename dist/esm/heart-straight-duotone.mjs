export const name="heart-straight-duotone";
export const id="dl_e42e33fe9c4f458782cd";
export const url=new URL("../icons/symbols/ratings-favorites/heart-straight/heart-straight-duotone.svg?v=ad105ce88883fd426c579383f4579306bcf3e9f085b75d8948cfa1c9dd756deb",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
