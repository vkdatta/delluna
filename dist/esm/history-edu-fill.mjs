export const name="history-edu-fill";
export const id="dl_101d12385af875b87348";
export const url=new URL("../icons/time/clocks-timers/history-edu/history-edu-fill.svg?v=2d0e13600c358a4dbc5cbb857b99c7e4c80c8b7a8cded763ae3a9dfde7f73820",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
