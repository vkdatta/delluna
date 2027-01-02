export const name="barbell-bold";
export const id="dl_fa8454f9a2a4424989d3";
export const url=new URL("../icons/health-medical/fitness-wellness/barbell/barbell-bold.svg?v=66411484fba355fe2b3c8310cd0547e40b67bd8e8716ec9b1de695dde40d69cc",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
