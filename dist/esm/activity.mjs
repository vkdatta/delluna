export const name="activity";
export const id="dl_48d533dc4f5e41528e99";
export const url=new URL("../icons/health-medical/fitness-wellness/activity/activity.svg?v=0b09fcf8f48ad0f27a28acf0cc004cca04be4c12856ca73e52a22bb7a14d8a4c",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
