export const name="not-started-fill";
export const id="dl_9ce32fcdc98f9ee4ca03";
export const url=new URL("../icons/ui/status-alerts/not-started/not-started-fill.svg?v=c4902dcc29530ddf14a2b7fd60e3e13b8853a6a4e155410e6b54d669950f564a",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
