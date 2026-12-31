export const name="arrow-big-down-bold";
export const id="dl_9871c8fdd04a4e9c9c7e";
export const url=new URL("../icons/delluna-arrows-6-weights/arrow-big-down/arrow-big-down-bold.svg?v=3741e81794c675fb92c556a68c42dd0ca0a8e2e2d80d0906e00bf31c2bccac7a",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
