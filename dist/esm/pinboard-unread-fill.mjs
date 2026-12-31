export const name="pinboard-unread-fill";
export const id="dl_40a8155eecb36016e566";
export const url=new URL("../icons/ui/layout-panels/pinboard-unread/pinboard-unread-fill.svg?v=0621cf00631be8e3f961dbeff348793137be7b75290f9c88b0d380e1d7ee0353",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
