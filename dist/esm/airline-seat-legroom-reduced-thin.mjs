export const name="airline-seat-legroom-reduced-thin";
export const id="dl_b038141e817e47c9813c";
export const url=new URL("../icons/icons/airline-seat-legroom-reduced/airline-seat-legroom-reduced-thin.svg?v=3f93ed7ce5a67126e3688c8e41117064eb592b7944cd37d45a9b16c8abcbf338",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
