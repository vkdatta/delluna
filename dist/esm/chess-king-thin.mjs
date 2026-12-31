export const name="chess-king-thin";
export const id="dl_63636f263fa84f84a8d8";
export const url=new URL("../icons/icons/chess-king/chess-king-thin.svg?v=702a1556a4253a7efff5a83c19902c363bc7ae2d23c8224af92f4062c5e5f494",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
