export const name="cancel";
export const id="dl_ae4f2c15dd71eb53a95b";
export const url=new URL("../icons/ui/actions/cancel/cancel.svg?v=ad94e0ea7ebbc1d71a1e6bd48ecd94a140413e13598560b91c9cb7d596bebcd2",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
