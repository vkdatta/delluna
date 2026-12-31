export const name="arrow-bend-up-right-thin";
export const id="dl_4937b10a768c47fd8fc6";
export const url=new URL("../icons/arrows/straight/arrow-bend-up-right/arrow-bend-up-right-thin.svg?v=692625fd83fad69e6e44066a250cfdb1f00e0421ae40241ac3f6ee5d818623f2",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
