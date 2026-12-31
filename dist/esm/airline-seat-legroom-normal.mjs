export const name="airline-seat-legroom-normal";
export const id="dl_7c52f1c17e5542fd8270";
export const url=new URL("../icons/icons/airline-seat-legroom-normal/airline-seat-legroom-normal.svg?v=9ab87758bbbac7f276c0a2ca95dfa784989e950c6d1b16bc58a9b66689bf38c3",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
