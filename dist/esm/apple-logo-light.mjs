export const name="apple-logo-light";
export const id="dl_e5b7a373f66e47f9a93d";
export const url=new URL("../icons/brands/logos/apple-logo/apple-logo-light.svg?v=834cd836e6171c1c71db88aa71b1e874fd839a265ee24638b09db5b8433e8429",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
