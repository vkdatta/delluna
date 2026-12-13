export const name="arrow-square-up";
export const id="dl_fe52e7a8f9124131bab0";
export const url=new URL("../icons/arrows/in-circle-square/arrow-square-up/arrow-square-up.svg?v=0530c14e1a023d7080fc54329885fd01278322ce65e03eda61e4705937643790",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
