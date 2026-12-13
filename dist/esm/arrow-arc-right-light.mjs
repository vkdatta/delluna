export const name="arrow-arc-right-light";
export const id="dl_2718246905c14f6abd93";
export const url=new URL("../icons/arrows/straight/arrow-arc-right/arrow-arc-right-light.svg?v=edb9f0611046fed44d6c074f25070114c3158ac50be62b6f84ce84ffd32857d8",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
