export const name="history-2-fill";
export const id="dl_d21490940f0d18009a42";
export const url=new URL("../icons/time/clocks-timers/history-2/history-2-fill.svg?v=d27b17dc716290b765aa0875e202161d28e325fb5bafe334309d12452d4dd54d",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
