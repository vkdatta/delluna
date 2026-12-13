export const name="resize-fill";
export const id="dl_859d3938e4f34041b63f";
export const url=new URL("../icons/arrows/move-resize/resize/resize-fill.svg?v=b5e29ea104c67d334ebbc88b1b71a19f74a7bfcbc0589fb640c8bbe06cf652e1",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
