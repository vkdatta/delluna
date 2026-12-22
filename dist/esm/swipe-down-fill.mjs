export const name="swipe-down-fill";
export const id="dl_e7f50d9bf3647d71e757";
export const url=new URL("../icons/mobile/gestures-sensors/swipe-down/swipe-down-fill.svg?v=31063347b8f45c0f5612f3cf206f6933e7728a70b93740dbf5f9133b25429e9d",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
