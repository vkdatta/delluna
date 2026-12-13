export const name="square-parking-off";
export const id="dl_283f7da5408a4df0a763";
export const url=new URL("../icons/transport/cars-road/square-parking-off/square-parking-off.svg?v=3c7a147af063c775621b31c5ba4048a5adc74a5b16226586f72362b457634c9d",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
