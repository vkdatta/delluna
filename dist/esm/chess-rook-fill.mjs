export const name="chess-rook-fill";
export const id="dl_14c14d272a254c02b7dc";
export const url=new URL("../icons/icons/chess-rook/chess-rook-fill.svg?v=02c1ba3df16c1cabbf71e232970e3772d275fcf68c6805f3187b8973f1a412cd",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
