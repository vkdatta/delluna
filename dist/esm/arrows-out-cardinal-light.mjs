export const name="arrows-out-cardinal-light";
export const id="dl_24288cdd69954750bdf8";
export const url=new URL("../icons/arrows/swap-sync/arrows-out-cardinal/arrows-out-cardinal-light.svg?v=4c3008f2c503c383783668a11246e90353921c1fb436c57f909c40b2e8cf65a0",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
