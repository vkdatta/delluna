export const name="hourglass-simple-low-fill";
export const id="dl_26aaad2add7747aca183";
export const url=new URL("../icons/time/clocks-timers/hourglass-simple-low/hourglass-simple-low-fill.svg?v=880d687370367d8ada687ec43f60f1be55224b3fefcd48629d8cf497e23073d4",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
