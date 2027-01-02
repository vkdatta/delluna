export const name="view-stream";
export const id="dl_f6f264ee175b74ebf487";
export const url=new URL("../icons/ui/layout-panels/view-stream/view-stream.svg?v=f49168cc5500cba269e9f71f65d88656ab4eafee8029ca821682e048f0a67803",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
