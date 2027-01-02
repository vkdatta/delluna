export const name="confirmation-number";
export const id="dl_c379f8a60fa45136aecb";
export const url=new URL("../icons/math/numbers/confirmation-number/confirmation-number.svg?v=48c2ecb788a516f9a25f69c3de97af2d57aca6e974cba702234c2b7dd8058ad3",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
