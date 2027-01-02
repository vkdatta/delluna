export const name="trail-length-medium";
export const id="dl_ceb96f898c6892a2fcfd";
export const url=new URL("../icons/health-medical/fitness-wellness/trail-length-medium/trail-length-medium.svg?v=6050244e3e41e2a4818b43e6c56ecb54892eaca40d473bca60553f629f475b20",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
