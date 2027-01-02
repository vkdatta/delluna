export const name="pulse-alert";
export const id="dl_f9bda114d5cae29a4545";
export const url=new URL("../icons/health-medical/fitness-wellness/pulse-alert/pulse-alert.svg?v=800017ae4d759554b558a72bf1e1e13a9d7562735840928b77df869c890473fc",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
