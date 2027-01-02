export const name="experiment-fill";
export const id="dl_cd607e58a54a990edc57";
export const url=new URL("../icons/health-medical/science-lab/experiment/experiment-fill.svg?v=7d0642d1b088aa8c574c30d2bca1a6948350d9a7c0b48cdf167c8c28f4869602",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
