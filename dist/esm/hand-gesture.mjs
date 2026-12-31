export const name="hand-gesture";
export const id="dl_232b2a6b8cce7382a88b";
export const url=new URL("../icons/people/hands-gestures/hand-gesture/hand-gesture.svg?v=1497e1fb6f5595db713e4e99cf02e44658459b88fad930fa6e6319050ab276b8",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
