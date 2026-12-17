export const name="chat-teardrop-bold";
export const id="dl_47229015c28c4b0592c2";
export const url=new URL("../icons/communication/chat-messages/chat-teardrop/chat-teardrop-bold.svg?v=20877251d79c8ad79e18a03cc49ef72b9886bd041b2f3fc7d23557a295e1073f",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
