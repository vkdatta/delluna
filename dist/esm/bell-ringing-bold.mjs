export const name="bell-ringing-bold";
export const id="dl_442fbe9ce9fc4feaa76a";
export const url=new URL("../icons/ui/status-alerts/bell-ringing/bell-ringing-bold.svg?v=caa9b41a252a756eab4f2c8042ba82f0247999ea22f3482bc10760a9116be1f7",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
