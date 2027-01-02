export const name="score-fill";
export const id="dl_348df2b940b29c8e950c";
export const url=new URL("../icons/leisure/sports/score/score-fill.svg?v=40c0ca2e498bfb6574049be6e8c3354e2e1190efd539cb6f9abb54f5cb6b40ee",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
