export const name="passkey-fill";
export const id="dl_42e1954c92016b792ab0";
export const url=new URL("../icons/security/keys-passwords/passkey/passkey-fill.svg?v=3d44269cd24f449c293542606d68a8adc09e25b723f6330d965e89ae3c05c300",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
