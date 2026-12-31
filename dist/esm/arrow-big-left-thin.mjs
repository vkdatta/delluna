export const name="arrow-big-left-thin";
export const id="dl_0f1920bf64004714b0c2";
export const url=new URL("../icons/delluna-arrows-6-weights/arrow-big-left/arrow-big-left-thin.svg?v=ed55ab4706a6c329c64ad9756e5ffaaa84fb7bcc387d9bc700ae44eb97bb772c",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
