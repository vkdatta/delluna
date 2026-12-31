export const name="pin";
export const id="dl_6ede4a5f89724d77b1dc";
export const url=new URL("../icons/security/keys-passwords/pin/pin.svg?v=3d2bb325a24ed3f7f12660abe8a469e73d7a2990ee4a1bf658af90a380526bd9",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
