export const name="roofing";
export const id="dl_306c0a0a2c1ff02b7e90";
export const url=new URL("../icons/tools-energy/hand-tools/roofing/roofing.svg?v=41fcda0a3b0e5613fc758c0b85ed9e307f27e6200e368820c2d33747ab0c8e9f",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
