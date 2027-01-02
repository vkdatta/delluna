export const name="nest-display-max-fill";
export const id="dl_5983feb2e194df84c216";
export const url=new URL("../icons/smart-home/nest-devices/nest-display-max/nest-display-max-fill.svg?v=4436c7e35d4b5012ed1360eebc5abb5fa94fd21879e9bd24e4dbabe4a7f81906",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
