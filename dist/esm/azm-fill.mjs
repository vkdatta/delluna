export const name="azm-fill";
export const id="dl_8040b8e944fa3f8fa431";
export const url=new URL("../icons/health-medical/fitness-wellness/azm/azm-fill.svg?v=c3bc4722c52e8e030d6ed5beceb119975c2aa6cf9b9fdc336acfd54243d4358c",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
