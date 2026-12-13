export const name="chat-centered-slash-fill";
export const id="dl_3b68eb7f58414f0b856f";
export const url=new URL("../icons/communication/chat-messages/chat-centered-slash/chat-centered-slash-fill.svg?v=f65dacd4b2d59756a6d260925183be1f0ed64029f8e280fd9d13337079d7bef9",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
