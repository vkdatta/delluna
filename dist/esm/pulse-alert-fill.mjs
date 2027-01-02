export const name="pulse-alert-fill";
export const id="dl_1c3554e4de285789d6d8";
export const url=new URL("../icons/health-medical/fitness-wellness/pulse-alert/pulse-alert-fill.svg?v=ddb056b0222802483d1f30eb31f3f91b0c544003b4e6eafbc09206fab59ef3d6",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
