export const name="arrow-bend-double-up-right-bold";
export const id="dl_5aeb848cc3bc4bef8a8d";
export const url=new URL("../icons/arrows/straight/arrow-bend-double-up-right/arrow-bend-double-up-right-bold.svg?v=0344ccf513854d63cc45582343c0e1ce77502644ebb9f2036491a9799e696352",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
