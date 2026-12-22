export const name="pinch_zoom_in-fill";
export const id="dl_ff21c988f92e23b44756";
export const url=new URL("../icons/mobile/gestures-sensors/pinch_zoom_in/pinch_zoom_in-fill.svg?v=0bd3008a2d177878c1b9ad3c1fd5cce7a6ece0517e461f825963618210b23277",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
