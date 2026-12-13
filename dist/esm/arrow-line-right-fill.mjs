export const name="arrow-line-right-fill";
export const id="dl_f86875a0f0fb440ebe54";
export const url=new URL("../icons/arrows/straight/arrow-line-right/arrow-line-right-fill.svg?v=1755085d20b7cf71657686bc0a700b6c231334ee995e1845386bb89084011ac8",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
