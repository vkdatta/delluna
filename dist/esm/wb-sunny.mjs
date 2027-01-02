export const name="wb-sunny";
export const id="dl_828a9675330734e99a88";
export const url=new URL("../icons/media/image-editing/wb-sunny/wb-sunny.svg?v=6ee801f5b1e39c5f0d6179539b346cf66b1919d42bfc6a1b7d30eb4d1ee52e6b",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
