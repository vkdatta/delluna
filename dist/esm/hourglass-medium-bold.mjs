export const name="hourglass-medium-bold";
export const id="dl_6b71dc028a2b46a19ca0";
export const url=new URL("../icons/time/clocks-timers/hourglass-medium/hourglass-medium-bold.svg?v=4d3b221151259368a5e82359e24130a979c18c30eb417cafb2fd7697965cf980",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
