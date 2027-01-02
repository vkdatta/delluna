export const name="auto-awesome-motion";
export const id="dl_31d92117e9cfe7346c0d";
export const url=new URL("../icons/symbols/ratings-favorites/auto-awesome-motion/auto-awesome-motion.svg?v=01712f22b378630efe73350e98c7dce1bf854b0d912a4ee077bca931c513df3d",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
