export const name="downhill-skiing-fill";
export const id="dl_6ba25cfef95103478a76";
export const url=new URL("../icons/leisure/sports/downhill-skiing/downhill-skiing-fill.svg?v=bb6f2d7caa12bbb103c24c38fdb59d7230d92ca94e6b85f3b3df6dc566be9298",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
