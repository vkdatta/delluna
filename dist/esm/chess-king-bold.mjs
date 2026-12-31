export const name="chess-king-bold";
export const id="dl_c38b2d708add4ab1a9a9";
export const url=new URL("../icons/icons/chess-king/chess-king-bold.svg?v=87f1797ba50171b07a3d5d94cd942403ddf718f24b84097e991d70c478f8a157",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
