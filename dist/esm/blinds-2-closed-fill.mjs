export const name="blinds-2-closed-fill";
export const id="dl_dedf05e80c7c3e19ac72";
export const url=new URL("../icons/smart-home/doors-windows-furniture/blinds-2-closed/blinds-2-closed-fill.svg?v=3147990fba51931bcae40c5e2091277f5e8eb24268eb324617c636bab34626b0",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
