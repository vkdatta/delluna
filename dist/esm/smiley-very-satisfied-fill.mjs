export const name="smiley-very-satisfied-fill";
export const id="dl_89cbd188a9d82177d32b";
export const url=new URL("../icons/people/faces-emotions/smiley-very-satisfied/smiley-very-satisfied-fill.svg?v=80ba0b61f4ba80d9416f5e3672fb862924a943de2863cd90d971af9ded8f609f",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
