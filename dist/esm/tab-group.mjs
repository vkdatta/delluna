export const name="tab-group";
export const id="dl_f8d1f917607307049880";
export const url=new URL("../icons/ui/windows-tabs/tab-group/tab-group.svg?v=a9427aadc866a87561e2928a561eb4fab6cdf63023466f9242494c1abaaa5417",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
