export const name="popsicle-fill";
export const id="dl_f941a69b47644331ba92";
export const url=new URL("../icons/food-drink/food/popsicle/popsicle-fill.svg?v=e31dbd103244338913a4208ed8d68b3037663e491ca5f085f4eabdbd3db1da48",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
