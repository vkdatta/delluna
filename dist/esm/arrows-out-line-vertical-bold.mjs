export const name="arrows-out-line-vertical-bold";
export const id="dl_1e0cd554c44b470bbb34";
export const url=new URL("../icons/arrows/swap-sync/arrows-out-line-vertical/arrows-out-line-vertical-bold.svg?v=bff11ea11160b1445ff62a48e227fb7bdfaef86c1dfa1bb5b3d36756dc161a43",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
