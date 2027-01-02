export const name="widget-medium-fill";
export const id="dl_338dcc5f207afe46ff20";
export const url=new URL("../icons/mobile/apps/widget-medium/widget-medium-fill.svg?v=d9239351444dfa47458898638f0e8bd00d2555d2b1ae99616c960781553ec06f",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
