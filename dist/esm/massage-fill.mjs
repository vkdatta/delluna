export const name="massage-fill";
export const id="dl_c12c660f5da83c7430c4";
export const url=new URL("../icons/health-medical/fitness-wellness/massage/massage-fill.svg?v=8c2d212332d3251b12d14a1d819bbfc5d85ce4e059ffbfbc02ffe58234320846",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
