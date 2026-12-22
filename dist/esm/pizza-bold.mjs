export const name="pizza-bold";
export const id="dl_ebc8dcdc1b6c4bc2a2af";
export const url=new URL("../icons/food-drink/food/pizza/pizza-bold.svg?v=2de6d09f31041ba98c1c96eb8f5c1cc180ffdeded52d8e5cac1e6aca6efec0bf",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
