export const name="seal-check-light";
export const id="dl_085211799d5c0cdda085";
export const url=new URL("../icons/security/shields-protection/seal-check/seal-check-light.svg?v=8f12ff811dded1b7d0a1e34514ba702a295840419b7acaf1e46442c137cb23c9",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
