export const name="golf_course-fill";
export const id="dl_d592f4c38554f1613b4a";
export const url=new URL("../icons/leisure/sports/golf_course/golf_course-fill.svg?v=50c59f253e94ab162163537f48d475ca199cb682c4e5e7c1f8d057e1811f28bd",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
