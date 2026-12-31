export const name="arrow-big-down-thin";
export const id="dl_6546e53c0cfa4fa7b5e8";
export const url=new URL("../icons/delluna-arrows-6-weights/arrow-big-down/arrow-big-down-thin.svg?v=c350406cfd2f339a71972b92fc0670b00ffbad388f3033d4b39b23b840fd4113",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
