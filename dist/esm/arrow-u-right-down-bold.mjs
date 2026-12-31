export const name="arrow-u-right-down-bold";
export const id="dl_a187b503962c4bf5afad";
export const url=new URL("../icons/arrows/straight/arrow-u-right-down/arrow-u-right-down-bold.svg?v=5e7079f038573e3728f5b3bfa967b8859025054e6bfedf66a4a62a79b7fdfb45",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
