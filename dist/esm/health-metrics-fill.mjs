export const name="health-metrics-fill";
export const id="dl_412fb1a6da0d2a780935";
export const url=new URL("../icons/health-medical/medical-care/health-metrics/health-metrics-fill.svg?v=8c6327af48cbe1f1f8e95b885c615ab724abc2ce9cd693fe7c4d5b83d6d6e37d",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
