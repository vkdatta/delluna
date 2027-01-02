export const name="elevation-fill";
export const id="dl_0b2c3ef5966b0180711f";
export const url=new URL("../icons/health-medical/fitness-wellness/elevation/elevation-fill.svg?v=32daf521f15c8530b25a3e31d9c2dd3b780df4d7cd211510c72fc39adf0537b6",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
