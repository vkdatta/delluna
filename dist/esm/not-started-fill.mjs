export const name="not-started-fill";
export const id="dl_9ce32fcdc98f9ee4ca03";
export const url=new URL("../icons/ui/status-alerts/not-started/not-started-fill.svg?v=f4707cfd573bd5a47823378029a30f9ea10d6a4bba9e3e08e249ace48203713e",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
