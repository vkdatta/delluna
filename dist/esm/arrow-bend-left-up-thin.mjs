export const name="arrow-bend-left-up-thin";
export const id="dl_c1957a47cffb405581db";
export const url=new URL("../icons/arrows/straight/arrow-bend-left-up/arrow-bend-left-up-thin.svg?v=3a033c582ea44232a0705709f654e924f18c0d1873f961f8b0c6ceb34603fe99",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
