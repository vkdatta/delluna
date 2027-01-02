export const name="scoreboard";
export const id="dl_c522f2abf4bb6492874e";
export const url=new URL("../icons/leisure/sports/scoreboard/scoreboard.svg?v=55fc7495ba6ab293d91ddd70d6a31c2f14bc9b14bf50f2661ee314e3de7bec58",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
