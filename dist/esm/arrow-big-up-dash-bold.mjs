export const name="arrow-big-up-dash-bold";
export const id="dl_818cd3547b3045ceb9b5";
export const url=new URL("../icons/delluna-arrows-6-weights/arrow-big-up-dash/arrow-big-up-dash-bold.svg?v=89752fee285c65565412bb1b91119990cd73d7c4a6ed4966cb14ea880babeb2a",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
