export const name="info-bold";
export const id="dl_5ee9aa97abfa4514aa59";
export const url=new URL("../icons/ui/status-alerts/info/info-bold.svg?v=b8241eb546c8764cda301e10c63fc2a9c52c36d75a568832ef7244cb10d15d9b",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
