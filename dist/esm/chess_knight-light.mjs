export const name="chess_knight-light";
export const id="dl_7815af75abd544b2adfa";
export const url=new URL("../icons/icons/chess_knight/chess_knight-light.svg?v=de9a09d8ccd2ca5284ebe8232ac2ee297c605f98e176d425b4ff3f99b8a9e45d",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
