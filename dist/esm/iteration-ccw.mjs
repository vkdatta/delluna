export const name="iteration-ccw";
export const id="dl_953dbc6fe9f146cbbf49";
export const url=new URL("../icons/arrows/turns-curves/iteration-ccw/iteration-ccw.svg?v=304d626c712c6a5aae9458cd647c0f16baf22d6b3b5a1150701e09d35e8f4c07",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
