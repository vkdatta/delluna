export const name="arrow-elbow-right-up-fill";
export const id="dl_2c02f21b9ca342e4a85c";
export const url=new URL("../icons/arrows/straight/arrow-elbow-right-up/arrow-elbow-right-up-fill.svg?v=9483fb1df245e0e7262e802fef506483d7e408588567cb303da8d2b966ad8928",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
