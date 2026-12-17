export const name="number-eight-light";
export const id="dl_5b6770e4e35d406c9525";
export const url=new URL("../icons/math/numbers/number-eight/number-eight-light.svg?v=49121149b8b6c799549efda4dac8aa13a918e50952170166f29225020ec86f26",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
