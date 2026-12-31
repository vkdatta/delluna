export const name="swipe-right-2";
export const id="dl_8489e32fefcf32fab4fd";
export const url=new URL("../icons/mobile/gestures-sensors/swipe-right-2/swipe-right-2.svg?v=7a58c0eb13f5916bf9236b5b8989d648c23b72680f793f740211be67f35d57f7",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
