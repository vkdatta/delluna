export const name="symptoms-fill";
export const id="dl_b20d3a2853e5deaa8f4e";
export const url=new URL("../icons/health-medical/medical-care/symptoms/symptoms-fill.svg?v=eecb1710fa748d5c694df6a281173942cfd04bd53e577e5cbeca083c45b360f8",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
