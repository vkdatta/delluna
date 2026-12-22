export const name="number-eight-fill";
export const id="dl_7727e94ab53c45c6a134";
export const url=new URL("../icons/math/numbers/number-eight/number-eight-fill.svg?v=fce3b717991a4366d55aaed1fbb4014389b564897948bd55c666d1198f513dae",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
