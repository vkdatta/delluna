export const name="baby-changing-station-fill";
export const id="dl_3315fba81c728387fb76";
export const url=new URL("../icons/people/body-demographics/baby-changing-station/baby-changing-station-fill.svg?v=98ddac02149cde7d42f8a9f87677792c9de4d709ee38acb01c76ea6378be99b1",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
