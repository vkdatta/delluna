export const name="azm";
export const id="dl_58c7b83e5a523dce8eab";
export const url=new URL("../icons/health-medical/fitness-wellness/azm/azm.svg?v=d6abd7ab0f7f8e6155859920d595311ecdbd706a24862169e49ad4f5a3495cdc",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
