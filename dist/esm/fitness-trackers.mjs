export const name="fitness-trackers";
export const id="dl_2d68236a7abd7945d8e7";
export const url=new URL("../icons/health-medical/fitness-wellness/fitness-trackers/fitness-trackers.svg?v=301621a8b11fc6fc7eec6126d0c2c986680e050d30c819ca5b8ea564194068aa",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
