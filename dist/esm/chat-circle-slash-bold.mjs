export const name="chat-circle-slash-bold";
export const id="dl_967eac9179824eb2ba1e";
export const url=new URL("../icons/communication/chat-messages/chat-circle-slash/chat-circle-slash-bold.svg?v=a433381213d5b99d7d61bee86af9c76c92b65d0d1528a53085df02aa6a4ba91a",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
