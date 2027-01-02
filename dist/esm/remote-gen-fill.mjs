export const name="remote-gen-fill";
export const id="dl_d30ba979014e4901e2eb";
export const url=new URL("../icons/devices/computers/remote-gen/remote-gen-fill.svg?v=03f87cf6006b31890281668adf069815ab379b0c3383d6ff78e8136054572904",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
