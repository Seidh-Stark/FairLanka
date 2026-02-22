import activities from '../data/packagesData' // placeholder

export function fetchActivities(){
  return new Promise((res)=> setTimeout(()=> res(activities), 300))
}
