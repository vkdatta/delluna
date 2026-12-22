export const name="chess-knight-bold";
export const id="dl_7fb4d2c680644a5d8d7c";
export const url=new URL("../icons/icons/chess-knight/chess-knight-bold.svg?v=6f894be7bec7b0843259126d735e1bcf3b8e63e770ed09512437ae1be5ced7f4",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
