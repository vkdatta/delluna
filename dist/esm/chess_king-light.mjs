export const name="chess_king-light";
export const id="dl_554e362d774a459784bc";
export const url=new URL("../icons/icons/chess_king/chess_king-light.svg?v=47c91d5913e57d185e5189bb24202d7f165b22558c24335f70d058ef3b038fcb",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
