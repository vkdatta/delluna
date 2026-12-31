export const name="devices-thin";
export const id="dl_70b0616c96d44dd9a3fa";
export const url=new URL("../icons/devices/computers/devices/devices-thin.svg?v=ce2f45a2faa5e2f6a148c957de5e801268b9c9bb251a795536931018aaf6d97d",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
