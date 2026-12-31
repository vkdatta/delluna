export const name="arrow-bend-left-down-thin";
export const id="dl_b84d0f9dc5ed4413b805";
export const url=new URL("../icons/arrows/straight/arrow-bend-left-down/arrow-bend-left-down-thin.svg?v=ad6334a540fce4a266ecd5ea31d1cc229de3b5585f5cb1ac4435ef714e1306c1",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
