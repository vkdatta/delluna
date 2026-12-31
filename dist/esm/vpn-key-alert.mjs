export const name="vpn-key-alert";
export const id="dl_5e4b157288fe65b43b6e";
export const url=new URL("../icons/security/keys-passwords/vpn-key-alert/vpn-key-alert.svg?v=1833b10625520d993e6e6ce61ab939b71045582e1d9886ffd857274c97d35d6f",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
