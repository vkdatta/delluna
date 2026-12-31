export const name="arrow-u-left-up-duotone";
export const id="dl_c92d02a73150426cbedc";
export const url=new URL("../icons/arrows/straight/arrow-u-left-up/arrow-u-left-up-duotone.svg?v=dcba20d5a522c90e0a260c2e353ecb9896b09bdadb07d1091698d5395469ac1c",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
