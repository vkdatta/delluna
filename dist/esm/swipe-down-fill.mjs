export const name="swipe-down-fill";
export const id="dl_e7f50d9bf3647d71e757";
export const url=new URL("../icons/mobile/gestures-sensors/swipe-down/swipe-down-fill.svg?v=54ead285747b2fd012d1eb1c38f9c08ab8f94722208923af215463d7f9bc74c3",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
