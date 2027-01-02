export const name="ethernet-port";
export const id="dl_8c0ae73f8c4d4856aef8";
export const url=new URL("../icons/mobile/connectivity/ethernet-port/ethernet-port.svg?v=039ce951b8ea100e1fcbf6805a8e4f6f00968cf371c381e14dd1a0e3ba5ea22c",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
