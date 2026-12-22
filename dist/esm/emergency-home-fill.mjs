export const name="emergency-home-fill";
export const id="dl_4ab511319d558c0392f6";
export const url=new URL("../icons/health-medical/medical-care/emergency-home/emergency-home-fill.svg?v=302d72de202f919b20d91ad403e1b3d361000ab30bcdc0ba59ecee9fe3cbc9be",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
