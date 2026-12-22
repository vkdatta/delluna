export const name="fork-left";
export const id="dl_468edc049e7faa336263";
export const url=new URL("../icons/development/version-control/fork-left/fork-left.svg?v=a993b3c79e25572eefd22294dc33abf5432f4858507bbdf32e9a34507bff74e1",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
