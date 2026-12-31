export const name="codesandbox-logo-fill";
export const id="dl_1389f4ace47e456aa0fe";
export const url=new URL("../icons/brands/logos/codesandbox-logo/codesandbox-logo-fill.svg?v=463642faa1bcff9fe36de2c5dc2a09711e13d7752f3f24b9250b2570ac03779a",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
