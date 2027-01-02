export const name="stress-management";
export const id="dl_926f20dbadf342a265ec";
export const url=new URL("../icons/health-medical/fitness-wellness/stress-management/stress-management.svg?v=5fa6c4b7bf27b8686fba39f813f16c01ebb6a8a3c402da7f0b6cd3f8851819bc",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
