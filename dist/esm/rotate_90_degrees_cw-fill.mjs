export const name="rotate_90_degrees_cw-fill";
export const id="dl_9da5476b78d14eed3d8c";
export const url=new URL("../icons/arrows/swap-sync/rotate_90_degrees_cw/rotate_90_degrees_cw-fill.svg?v=d2341e8fd22bc5be3bd8720ba85ac684a6eda9af783a47fbf76ccb57fec5f53d",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
