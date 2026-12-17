export const name="arrow-line-up-left-fill";
export const id="dl_30e4c7ace49843f0a927";
export const url=new URL("../icons/arrows/straight/arrow-line-up-left/arrow-line-up-left-fill.svg?v=54411233fe697d8d5d552544c672f84be39e6326d46a63887ff13ae339d5166d",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
