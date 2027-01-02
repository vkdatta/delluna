export const name="trail-length-short";
export const id="dl_f6b4c099a48b20265079";
export const url=new URL("../icons/health-medical/fitness-wellness/trail-length-short/trail-length-short.svg?v=bde9f9963333ff651ccbf22d18f88515c6ec8660210e238648f28bd770fd0d85",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
