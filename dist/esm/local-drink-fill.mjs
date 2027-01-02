export const name="local-drink-fill";
export const id="dl_2396478719595b9a75e2";
export const url=new URL("../icons/food-drink/drinks/local-drink/local-drink-fill.svg?v=4b2cfca6f2943e34af0693204ca47caaf48de8ba5f650c1640c675db80fd2641",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
