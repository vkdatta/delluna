export const name="arrow-up-down";
export const id="dl_8ee503819d104e9e8572";
export const url=new URL("../icons/arrows/straight/arrow-up-down/arrow-up-down.svg?v=cb9c64fe801f1b2a0c68352758ec0b9bef470455749a922e1bf6b55765419add",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
