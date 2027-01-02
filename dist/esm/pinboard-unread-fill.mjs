export const name="pinboard-unread-fill";
export const id="dl_40a8155eecb36016e566";
export const url=new URL("../icons/ui/layout-panels/pinboard-unread/pinboard-unread-fill.svg?v=b81c48240bc8ab0b034baec040291a3da9ff733b6ceb6758ce7d686a4d35b74c",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
