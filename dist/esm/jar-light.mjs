export const name="jar-light";
export const id="dl_27f01f88898244709736";
export const url=new URL("../icons/food-drink/food/jar/jar-light.svg?v=2b32456e4c451bb225172a671fa47ddee8e5c7d49582cc7d50f9e4b7d12d6c00",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
