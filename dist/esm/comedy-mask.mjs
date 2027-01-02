export const name="comedy-mask";
export const id="dl_c11449515795ae936a88";
export const url=new URL("../icons/leisure/games-toys/comedy-mask/comedy-mask.svg?v=0a3d086d33afee03212e4d52718c26de4fea2668a2e3838be8930099efd576ba",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
