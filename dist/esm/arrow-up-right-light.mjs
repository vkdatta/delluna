export const name="arrow-up-right-light";
export const id="dl_5eca910667e44363a56f";
export const url=new URL("../icons/arrows/straight/arrow-up-right/arrow-up-right-light.svg?v=be26037a5acea7c236e3b0c2abb7083eb9ba36c85de38f49415c5befe2963989",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
