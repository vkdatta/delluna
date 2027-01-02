export const name="toys-fill";
export const id="dl_9815d237eca49096b22a";
export const url=new URL("../icons/leisure/games-toys/toys/toys-fill.svg?v=fd0f10ab312b03ae2a4a149dcd584fabb33923d5a3b43a2d0f1adc5fba16ed21",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
