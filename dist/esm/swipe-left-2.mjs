export const name="swipe-left-2";
export const id="dl_eed34a119ae33242ef76";
export const url=new URL("../icons/mobile/gestures-sensors/swipe-left-2/swipe-left-2.svg?v=0593baded7bbae71d470df95659ab8e280bda0e0dbdebad1ae4205d710a94d58",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
