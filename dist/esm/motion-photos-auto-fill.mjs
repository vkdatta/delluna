export const name="motion-photos-auto-fill";
export const id="dl_20167e94765aec0ab1a5";
export const url=new URL("../icons/media/images-gallery/motion-photos-auto/motion-photos-auto-fill.svg?v=62708d607e5e3fb311ea4cf217802da27a2dee79d5840b6a53d91e29892e08ef",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
