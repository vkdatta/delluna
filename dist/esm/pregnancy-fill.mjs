export const name="pregnancy-fill";
export const id="dl_ac06434f8e04e715d3e6";
export const url=new URL("../icons/health-medical/medical-care/pregnancy/pregnancy-fill.svg?v=a0bd8682ff07ceac473f8c77cac0738e93c5de1032fb948e1b9fe7a34589a1d0",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
