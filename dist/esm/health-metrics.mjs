export const name="health-metrics";
export const id="dl_341a92a9d62bb8fad648";
export const url=new URL("../icons/health-medical/medical-care/health-metrics/health-metrics.svg?v=153a034091c496711c1a8b7fb0acb8c13bc92a487ae891e4605a537022423e6b",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
