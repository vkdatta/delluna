export const name="crossword-fill";
export const id="dl_40596b879a07d0ca231e";
export const url=new URL("../icons/leisure/games-toys/crossword/crossword-fill.svg?v=cef3edea66b1866fb16d9e25c1b1cd9a05d8d3fffc92fd380713e0548cf48e66",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
