export const name="history-edu";
export const id="dl_4f18416adc19d4322f0a";
export const url=new URL("../icons/time/clocks-timers/history-edu/history-edu.svg?v=98053983bbd264236b9095dbb4871c3894144753f06241f9627fef0a306660c6",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
