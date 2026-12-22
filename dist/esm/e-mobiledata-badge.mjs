export const name="e-mobiledata-badge";
export const id="dl_a698b42c84508414b1ce";
export const url=new URL("../icons/mobile/cellular-signal/e-mobiledata-badge/e-mobiledata-badge.svg?v=4699ca2919092dfd3cba1e01d7892cbdbf2f24ca3f772eec7f8890598eca1fbf",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
