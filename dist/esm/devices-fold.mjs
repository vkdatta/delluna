export const name="devices-fold";
export const id="dl_7a4f58e047d513b1efaf";
export const url=new URL("../icons/devices/computers/devices-fold/devices-fold.svg?v=d56001bb70edf169e2a28282ca4731cfe0b74ca0e6fd03639e58342d0918100c",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
