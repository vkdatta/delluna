export const name="presentation-fill";
export const id="dl_e7e79fc3be3949d9952f";
export const url=new URL("../icons/media/video-cinema/presentation/presentation-fill.svg?v=372652cba5a42c3c464ea44d2c69104eced77bf8e43ea01b9511c75e8105322b",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
