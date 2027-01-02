export const name="sports-rugby";
export const id="dl_a8b368192b4194d94644";
export const url=new URL("../icons/leisure/sports/sports-rugby/sports-rugby.svg?v=c0936e62789881d37175fce90b386f10edcefbc68ea9074e4ccfdf1cf32fe418",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
