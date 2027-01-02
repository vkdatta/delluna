export const name="golf-course-fill";
export const id="dl_d592f4c38554f1613b4a";
export const url=new URL("../icons/leisure/sports/golf-course/golf-course-fill.svg?v=e4617e4112a0412ee0b2ecc7fca21f9d6aa2ed9b8a7727c27e5574a52762c417",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
