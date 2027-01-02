export const name="monitor-heart";
export const id="dl_6b8d7a1dea3a7294563f";
export const url=new URL("../icons/health-medical/medical-care/monitor-heart/monitor-heart.svg?v=e9f10d6462c66611f9f0b48181b366e75895ab5d82e86352d2f9c30b1344fd16",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
