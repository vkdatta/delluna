export const name="hourglass-arrow-down";
export const id="dl_ccb031772d375cbd658d";
export const url=new URL("../icons/time/clocks-timers/hourglass-arrow-down/hourglass-arrow-down.svg?v=440ed4f020f45dc47b826672fe7620e9aaa194191987dcffabc786cf092e5c4a",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
