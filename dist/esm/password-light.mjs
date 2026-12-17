export const name="password-light";
export const id="dl_3dfb72b7eaad48e9b732";
export const url=new URL("../icons/security/keys-passwords/password/password-light.svg?v=c8297812293460aa25d5f7336bbf7b8e824e209cdd219413060b1e3425edf812",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
