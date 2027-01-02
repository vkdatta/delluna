export const name="walk";
export const id="dl_af0b512ab5ef3e272289";
export const url=new URL("../icons/health-medical/fitness-wellness/walk/walk.svg?v=ddc847629ff3b015fee31c931e18e4a100657d720f46bcc6664a64740e3e5962",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
