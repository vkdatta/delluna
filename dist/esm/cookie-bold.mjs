export const name="cookie-bold";
export const id="dl_1c6dd0f02ec240bd9664";
export const url=new URL("../icons/food-drink/food/cookie/cookie-bold.svg?v=5aa36899be7df2fdf77872f6d21920c6966463ad70855401233337c24758e5f2",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
