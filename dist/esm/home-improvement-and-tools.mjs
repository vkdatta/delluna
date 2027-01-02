export const name="home-improvement-and-tools";
export const id="dl_523a3271f3ccdaa830b3";
export const url=new URL("../icons/tools-energy/hand-tools/home-improvement-and-tools/home-improvement-and-tools.svg?v=79b06bd4dad7848a16752a1804a8bd7e5dd6cd0f6ef8f81b95ccb8d5f025bfd5",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
