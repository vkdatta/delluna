export const name="component-exchange";
export const id="dl_c37cfff5eb3f6476bea6";
export const url=new URL("../icons/development/code/component-exchange/component-exchange.svg?v=8bbcb409490ee8915172610940ee1a25c634b6113bbbb094a4146db3281feece",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
