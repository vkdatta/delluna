export const name="labs";
export const id="dl_daf122b725081f25ddca";
export const url=new URL("../icons/health-medical/science-lab/labs/labs.svg?v=9213d7163b9337cb0d5fd30986b58dcc644e52f7799b5538b9ddd2fc3df4c801",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
