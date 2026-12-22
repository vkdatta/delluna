export const name="widget-medium-fill";
export const id="dl_338dcc5f207afe46ff20";
export const url=new URL("../icons/mobile/apps/widget-medium/widget-medium-fill.svg?v=32f03454b73270c753e1eec8b0a25cd953a69cbc90f3fd2c0b3b7277c2d7bdc1",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
