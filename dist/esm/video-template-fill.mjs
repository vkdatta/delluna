export const name="video-template-fill";
export const id="dl_0ad833c037dac2ce0c8b";
export const url=new URL("../icons/media/video-cinema/video-template/video-template-fill.svg?v=73b3b0648324ad837c87f79392d443fddb42591e17457b5933f93f291de0c326",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
