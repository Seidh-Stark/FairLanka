import destinations from '../data/packagesData' // placeholder until real data

export function fetchDestinations(){
  return new Promise((res)=> setTimeout(()=> res(destinations), 300))
}
