export const name="hand-heart-thin";
export const id="dl_f337eb0b936140edace5";
export const url=new URL("../icons/people/hands-gestures/hand-heart/hand-heart-thin.svg?v=7a02e96ce86271efa087bb42c0e6f064c2ca0fc06b0900dbd2f46a6ef0767ae6",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
