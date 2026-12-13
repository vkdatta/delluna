export const name="collapse_up";
export const id="dl_279061c9040e6160e46b";
export const url=new URL("../icons/arrows/expand-collapse/collapse_up/collapse_up.svg?v=c78ecbced28a63ee1968742301dd807574354bf082dcb8699b7ed9f060454013",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
