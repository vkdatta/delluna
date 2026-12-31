export const name="vacuum-2";
export const id="dl_55b3adb1bd6dd54ce7ff";
export const url=new URL("../icons/smart-home/appliances-kitchen/vacuum-2/vacuum-2.svg?v=b48a8d21ba27b7502788f22b40e96c6a82c3d64309b196d618474990a745637e",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
