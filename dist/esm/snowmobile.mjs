export const name="snowmobile";
export const id="dl_8cf4b0c20fdad09d48f2";
export const url=new URL("../icons/transport/cars-road/snowmobile/snowmobile.svg?v=1ee2a53ee82aa143ebaaca4885fbd4db0478debe9b86b6c2547af82050105e4c",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
