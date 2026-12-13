export const name="battery-vertical-high-thin";
export const id="dl_49af5d19c95d4508974d";
export const url=new URL("../icons/mobile/battery/battery-vertical-high/battery-vertical-high-thin.svg?v=dcf832b5f620dd72ff90a68200a8be6ca2d3c33538593462cf74c1527f45a8f7",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
