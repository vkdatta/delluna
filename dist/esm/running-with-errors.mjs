export const name="running-with-errors";
export const id="dl_12030134f333d0af5d5e";
export const url=new URL("../icons/health-medical/fitness-wellness/running-with-errors/running-with-errors.svg?v=630046692cb781203902e3d9129c21242e3f1a39666f9f3642ba7bf09d98967e",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
