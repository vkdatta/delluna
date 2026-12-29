export const name="airline-seat-legroom-reduced-bold";
export const id="dl_6ebe0836104d459eaf2d";
export const url=new URL("../icons/icons/airline-seat-legroom-reduced/airline-seat-legroom-reduced-bold.svg?v=c02a62c632ed026095fab0b6e29a9ea85ce42d275bdae40fe66b73a8de86e5f2",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
