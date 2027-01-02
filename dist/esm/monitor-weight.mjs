export const name="monitor-weight";
export const id="dl_344ae6fd1b902af5f57c";
export const url=new URL("../icons/health-medical/fitness-wellness/monitor-weight/monitor-weight.svg?v=5dc44495ef5e45f7c1539c25c1fb9ffa40288b118c083a30ec2e5541ed125fb7",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
