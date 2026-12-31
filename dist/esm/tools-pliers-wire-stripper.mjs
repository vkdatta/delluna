export const name="tools-pliers-wire-stripper";
export const id="dl_12546af77cffe8d13d96";
export const url=new URL("../icons/tools-energy/hand-tools/tools-pliers-wire-stripper/tools-pliers-wire-stripper.svg?v=6c8940f15bfc352f5abe31026d708ee9fc72066ea71b84862ae0eda1e4f13e2d",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
