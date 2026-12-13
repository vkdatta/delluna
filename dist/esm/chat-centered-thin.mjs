export const name="chat-centered-thin";
export const id="dl_0fb55f86b8dd482e868d";
export const url=new URL("../icons/communication/chat-messages/chat-centered/chat-centered-thin.svg?v=aabb42866fdb85c6d8870c8ea625248d6b998a05b07d219f4ca9b71fa3d142d4",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
