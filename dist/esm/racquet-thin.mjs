export const name="racquet-thin";
export const id="dl_29edecd31ddc46758df2";
export const url=new URL("../icons/leisure/sports/racquet/racquet-thin.svg?v=e7cec5dd23bfef09f7c04c7727f72621351ec44548a417c1980416fff292c588",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
