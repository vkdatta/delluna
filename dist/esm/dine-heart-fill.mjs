export const name="dine-heart-fill";
export const id="dl_aae77abb313a3333ca8d";
export const url=new URL("../icons/food-drink/food/dine-heart/dine-heart-fill.svg?v=7dd218e1fc55f014485197b1d999961d8fdbeb9f58623a05420c42e7446cdfdd",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
