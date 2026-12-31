export const name="airline-seat-legroom-reduced";
export const id="dl_2d8c9c4d0871462482e1";
export const url=new URL("../icons/icons/airline-seat-legroom-reduced/airline-seat-legroom-reduced.svg?v=adee7d64861dcbfde07ade122cd61bcf01d2aef30cc51f8d6d476adad99bf682",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
