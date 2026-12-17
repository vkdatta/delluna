export const name="arrow-line-up-left-thin";
export const id="dl_dd88eccb3d2e4819bf69";
export const url=new URL("../icons/arrows/straight/arrow-line-up-left/arrow-line-up-left-thin.svg?v=530a706ecafd84086f91cea191f6e40cf50ef02d5db6b33ef8e14800b4cc5d66",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
