export const name="license-fill";
export const id="dl_191089ec7346ebea5793";
export const url=new URL("../icons/security/shields-protection/license/license-fill.svg?v=628c0c477ad41424be8fa345ef238c05742060654b086b76694347783e33ee7c",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
