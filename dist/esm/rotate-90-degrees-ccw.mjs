export const name="rotate-90-degrees-ccw";
export const id="dl_c112a148b39f1a1bfa33";
export const url=new URL("../icons/arrows/swap-sync/rotate-90-degrees-ccw/rotate-90-degrees-ccw.svg?v=bb5ad59fe57fdb4989dc0265bca20535d57f7127e361371d06639e702bee0fe1",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
