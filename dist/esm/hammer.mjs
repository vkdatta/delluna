export const name="hammer";
export const id="dl_7e261ef9e1ab460da694";
export const url=new URL("../icons/tools-energy/hand-tools/hammer/hammer.svg?v=0deb1d415e5d4dcfd761bdbb03b305b9500d041c0236ea77b92339c6c1cd33b8",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
