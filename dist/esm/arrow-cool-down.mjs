export const name="arrow-cool-down";
export const id="dl_168366aee708110185e0";
export const url=new URL("../icons/arrows/straight/arrow-cool-down/arrow-cool-down.svg?v=c5507e1b5e75315c38b5eb758c36e6ee4e0105d8ad2f2eab38184c698ee83933",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
