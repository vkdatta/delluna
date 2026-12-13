export const name="webcam-duotone";
export const id="dl_454b9398617d8aa774db";
export const url=new URL("../icons/media/video-cinema/webcam/webcam-duotone.svg?v=596708d8e00130f46b0c3eac46ec9cd88b83d3b69d2542077489b6039920be91",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
