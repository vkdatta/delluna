export const name="wrist";
export const id="dl_84433bdedcad747c80c1";
export const url=new URL("../icons/health-medical/anatomy-specialties/wrist/wrist.svg?v=cc078ecb21f727c73a84e8f52893f644beffc937bed97aab81a58d824d9f758f",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
