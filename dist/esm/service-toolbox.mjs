export const name="service-toolbox";
export const id="dl_f4e1c0599b4372739b27";
export const url=new URL("../icons/tools-energy/hand-tools/service-toolbox/service-toolbox.svg?v=f0491fb0540880dd973678f6ffbde440f2cb33b7c84eaed6e314573830980161",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
