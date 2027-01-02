export const name="computer-arrow-up";
export const id="dl_401cc0d3df9bf4d253f4";
export const url=new URL("../icons/devices/computers/computer-arrow-up/computer-arrow-up.svg?v=97a371d5c11dac54562e22974d09163b94f853e68858a97bd8936d04bb3b0bbb",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
