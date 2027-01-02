export const name="scene-fill";
export const id="dl_63cb15e8d280baad2f81";
export const url=new URL("../icons/media/video-cinema/scene/scene-fill.svg?v=3320692e50e5ec31b8fe31be259d8419085700708acfa28b3711f3ce190068d4",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
