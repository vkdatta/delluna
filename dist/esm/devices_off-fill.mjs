export const name="devices_off-fill";
export const id="dl_df74ef377ba2778a0992";
export const url=new URL("../icons/devices/computers/devices_off/devices_off-fill.svg?v=02f747d02cd0c994e84e866e2bd7f533a329a28d8619ec2fa2edf019ee4e98fe",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
