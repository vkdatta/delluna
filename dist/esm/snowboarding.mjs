export const name="snowboarding";
export const id="dl_d8600ea18819b0003e65";
export const url=new URL("../icons/leisure/sports/snowboarding/snowboarding.svg?v=0feda61daaeaf3e9e29988148cc4c8e6d62782e8e9fe04fdd497d334976542ed",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
