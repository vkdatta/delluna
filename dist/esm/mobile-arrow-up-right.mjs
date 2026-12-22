export const name="mobile-arrow-up-right";
export const id="dl_772d720b2340c6bf9e96";
export const url=new URL("../icons/mobile/phone/mobile-arrow-up-right/mobile-arrow-up-right.svg?v=84bc2d9ae02b409696e430e3d6b92531116e974ea79d778c5d036f2207749381",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
