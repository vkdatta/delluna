export const name="list-star";
export const id="dl_a49c0af66e9046388e1e";
export const url=new URL("../icons/text-editing/lists/list-star/list-star.svg?v=38454056dae0e35359d82fe1569a2d42bdde1b3eaeb43f1195032f4e9fd2eeca",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
