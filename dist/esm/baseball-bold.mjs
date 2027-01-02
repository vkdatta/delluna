export const name="baseball-bold";
export const id="dl_5fbd2db381fb4b74a1cc";
export const url=new URL("../icons/leisure/sports/baseball/baseball-bold.svg?v=95e937cf10087ddcd6996ecdd6a9b3a7e0c0ce0c1a80f02f3af41434e3d3eccd",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
