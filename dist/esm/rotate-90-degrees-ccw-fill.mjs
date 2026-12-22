export const name="rotate-90-degrees-ccw-fill";
export const id="dl_cfc6ff1111c5c17ff952";
export const url=new URL("../icons/arrows/swap-sync/rotate-90-degrees-ccw/rotate-90-degrees-ccw-fill.svg?v=2d57aead85753fc09d42da86675eb650a2e753965740246ca270b244ab96553a",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
