export const name="extension";
export const id="dl_b4b6d812687524f0b1ab";
export const url=new URL("../icons/leisure/games-toys/extension/extension.svg?v=472de380a4eac2547b3eea8cf6c2a3081925794f3088d98530df5229ae884b07",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
