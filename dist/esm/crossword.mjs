export const name="crossword";
export const id="dl_94012461b98fb66e7319";
export const url=new URL("../icons/leisure/games-toys/crossword/crossword.svg?v=77ce757cbbf8be400058250b1ae471fc3a59c0f878490433df8c6ce55d2fe7a4",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
