export const name="arrow-bend-down-right-bold";
export const id="dl_772aa05da92d41eda53b";
export const url=new URL("../icons/arrows/straight/arrow-bend-down-right/arrow-bend-down-right-bold.svg?v=1a271023d8f028229b51ca692b2a800d37d1530c24a8325af3f7491b2e76215b",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
