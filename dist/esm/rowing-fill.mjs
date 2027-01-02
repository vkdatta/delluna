export const name="rowing-fill";
export const id="dl_98bf4f4a992660131d1f";
export const url=new URL("../icons/health-medical/fitness-wellness/rowing/rowing-fill.svg?v=0c2c4dce8dc31f48f1149eef4670d09901afc2a9b8db99a80606b301538eee09",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
