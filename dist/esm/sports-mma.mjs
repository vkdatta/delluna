export const name="sports-mma";
export const id="dl_2b765f7a46133e80f842";
export const url=new URL("../icons/leisure/sports/sports-mma/sports-mma.svg?v=289322c7acc4fe80985d7e9e1694c42e8ec87d9a5fd3705d0855a61d7fd6273b",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
