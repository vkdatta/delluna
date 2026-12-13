export const name="arrow-circle-up-right-light";
export const id="dl_7d0b946d336b4ee0a8ea";
export const url=new URL("../icons/arrows/in-circle-square/arrow-circle-up-right/arrow-circle-up-right-light.svg?v=abcc3bb3d57c2528dec0fc5c78f0fa9d58207b9b9d845653666dc75294ce4bca",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
