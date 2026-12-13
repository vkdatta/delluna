export const name="seal-duotone";
export const id="dl_f0ca0338b4ee9da482be";
export const url=new URL("../icons/security/shields-protection/seal/seal-duotone.svg?v=b4b6255ae5c66a7315f037b0eb9655e2617adb056413fca5ee1b62f705d3261e",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
