export const name="monitor-heart-fill";
export const id="dl_704e3881505bf46179e4";
export const url=new URL("../icons/health-medical/medical-care/monitor-heart/monitor-heart-fill.svg?v=75ab20869531b3a7ca89b5657019224a8924f7649f3c766e47b736a85fb079f9",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
