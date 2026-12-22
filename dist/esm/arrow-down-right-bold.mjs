export const name="arrow-down-right-bold";
export const id="dl_1e315d461f804aceb71c";
export const url=new URL("../icons/arrows/straight/arrow-down-right/arrow-down-right-bold.svg?v=8e107bfe4c746c762c97a7dbb6472db4669947ccdb5498fa843448ce8f6b69f4",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
