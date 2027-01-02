export const name="playground-2-fill";
export const id="dl_12efbb41e7d4b7d1d159";
export const url=new URL("../icons/leisure/games-toys/playground-2/playground-2-fill.svg?v=85f257c340b8bbc7c0cf7ff13fd7c0d9f3ee96627edc7d72aa85b84e36899449",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
