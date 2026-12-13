export const name="chat-circle-slash-thin";
export const id="dl_ea122442dee541d8bf05";
export const url=new URL("../icons/communication/chat-messages/chat-circle-slash/chat-circle-slash-thin.svg?v=abeb16d3f10839c9675db224e631b08f22938ea7a28a65de942be8e03023a4ed",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
