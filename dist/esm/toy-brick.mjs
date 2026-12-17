export const name="toy-brick";
export const id="dl_0e93b81aa2584d6a9e00";
export const url=new URL("../icons/leisure/games-toys/toy-brick/toy-brick.svg?v=f46c6379545277722f3b93db3ce313767c58db20509cb092947e8b4b64f143cc",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
