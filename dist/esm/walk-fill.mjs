export const name="walk-fill";
export const id="dl_d97950b73e3cf74f9e9a";
export const url=new URL("../icons/health-medical/fitness-wellness/walk/walk-fill.svg?v=520c21903d51cee34ca9aebcfa034c9a5eb4e91290c148e921f6f19fec05b799",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
