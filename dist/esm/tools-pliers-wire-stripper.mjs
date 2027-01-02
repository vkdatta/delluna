export const name="tools-pliers-wire-stripper";
export const id="dl_12546af77cffe8d13d96";
export const url=new URL("../icons/tools-energy/hand-tools/tools-pliers-wire-stripper/tools-pliers-wire-stripper.svg?v=8d6bbe9469fb13cb59640d704e87bd4a7cc71b3a71f495b1dd988024786571f6",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
