export const name="right-panel-open-fill";
export const id="dl_e04d6fda714494fd59be";
export const url=new URL("../icons/ui/layout-panels/right-panel-open/right-panel-open-fill.svg?v=5bbaa4a9c76b128200b846ff2e783e33bdb87bc87223143f99669bdb2fdea1bb",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
