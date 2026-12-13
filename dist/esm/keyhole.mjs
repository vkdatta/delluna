export const name="keyhole";
export const id="dl_2aa6f2f330c94fd1af63";
export const url=new URL("../icons/security/keys-passwords/keyhole/keyhole.svg?v=59071cfdef0fc194f9da2a8e4bddc6ae133914004f4a47eb946be2cee1e5d0b5",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
