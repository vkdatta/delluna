export const name="railway_alert_2";
export const id="dl_3a1f71411f86a40978d6";
export const url=new URL("../icons/transport/public-transit/railway_alert_2/railway_alert_2.svg?v=20420d51c5a32ace03ad70e526ae3082575bd5e825f2c9e06dab808f46ce972b",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
