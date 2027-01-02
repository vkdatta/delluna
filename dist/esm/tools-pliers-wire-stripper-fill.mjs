export const name="tools-pliers-wire-stripper-fill";
export const id="dl_bad78b5fb187f4c01f22";
export const url=new URL("../icons/tools-energy/hand-tools/tools-pliers-wire-stripper/tools-pliers-wire-stripper-fill.svg?v=bae26cc16f8c7e6c9ce11d7bb01f25b38dc57689416702fd90c0cd2099a35580",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
