export const name="glucose-fill";
export const id="dl_8a2dd5cbda6647fac3ff";
export const url=new URL("../icons/health-medical/medical-care/glucose/glucose-fill.svg?v=ecf9d40948109b69cbafc13d489ba67b956a013f91165ba1519762822198dd3d",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
