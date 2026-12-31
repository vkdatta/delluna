export const name="tools-pliers-wire-stripper-fill";
export const id="dl_bad78b5fb187f4c01f22";
export const url=new URL("../icons/tools-energy/hand-tools/tools-pliers-wire-stripper/tools-pliers-wire-stripper-fill.svg?v=03097429b21f34a5109b403d093aad9fbf360210295900a0779045f449ef43a5",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
