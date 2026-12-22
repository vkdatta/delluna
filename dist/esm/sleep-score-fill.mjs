export const name="sleep-score-fill";
export const id="dl_98ef4e9d52de6a644308";
export const url=new URL("../icons/health-medical/fitness-wellness/sleep-score/sleep-score-fill.svg?v=f972fc3bcdd511ee7b5eab3ef22a8c01591b4e43da99ec7b94879d77a2e7c51b",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
