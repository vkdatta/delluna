export const name="right-panel-open-fill";
export const id="dl_e04d6fda714494fd59be";
export const url=new URL("../icons/ui/layout-panels/right-panel-open/right-panel-open-fill.svg?v=ec369facba14356a741da08da40084c2f85ab96403dfac8e7ddbb3a68f357917",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
