export const name="drumstick";
export const id="dl_12bb75998b424731b03f";
export const url=new URL("../icons/food-drink/food/drumstick/drumstick.svg?v=e23c56edadd837bf4d7ed704f8b70b6a177002adfd69c703ef2533b65e86c7da",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
