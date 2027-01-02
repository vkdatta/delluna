export const name="watch-button";
export const id="dl_e0ce3d4a7583eb420bff";
export const url=new URL("../icons/devices/tablets-wearables/watch-button/watch-button.svg?v=67fda2838878992f766dd54bcf76b346b9748d5c47d851ed86aa0b7e6acb6239",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
