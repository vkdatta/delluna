export const name="health-metrics";
export const id="dl_341a92a9d62bb8fad648";
export const url=new URL("../icons/health-medical/medical-care/health-metrics/health-metrics.svg?v=dd1bd6fb68e48089324d71422aad4921809d21f4169a5e97e7c32bbe28abe048",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
