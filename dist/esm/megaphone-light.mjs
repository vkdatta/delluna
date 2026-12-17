export const name="megaphone-light";
export const id="dl_8e3847892a134f7589e4";
export const url=new URL("../icons/communication/chat-messages/megaphone/megaphone-light.svg?v=3ad4aaff760922b00f721e9f45c381e5946b5b4f6eebf65366d5f3406ba698b5",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
