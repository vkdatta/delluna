export const name="accessibility-thin";
export const id="dl_1bf9cd6173354c60811c";
export const url=new URL("../icons/icons/accessibility/accessibility-thin.svg?v=2cfb505f1a24d0d9154420fadcc50af5117beba227708e8116e7760347055223",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
