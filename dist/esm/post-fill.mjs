export const name="post-fill";
export const id="dl_f99f016b8f3e7867bf75";
export const url=new URL("../icons/communication/chat-messages/post/post-fill.svg?v=ddd61bb6cf5b17ab7d3d8b387434cfb1ddf5847d1e77d58d929be4d90eaecafd",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
