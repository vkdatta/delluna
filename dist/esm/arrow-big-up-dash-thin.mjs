export const name="arrow-big-up-dash-thin";
export const id="dl_56422b4651fb45ae9faa";
export const url=new URL("../icons/delluna-arrows-6-weights/arrow-big-up-dash/arrow-big-up-dash-thin.svg?v=6561a4ae43163d543ab72881b674cd47aac91473cb40d6aa83f98b1f2fe5973f",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
