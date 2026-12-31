export const name="auto-awesome-motion";
export const id="dl_31d92117e9cfe7346c0d";
export const url=new URL("../icons/symbols/ratings-favorites/auto-awesome-motion/auto-awesome-motion.svg?v=1b5c307c27de3ace3a1d76ed8e436a3cca5d2786ab92ad4c1c1637143a51fc24",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
