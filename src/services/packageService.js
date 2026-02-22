import packages from '../data/packagesData'

export function fetchPackages(){
  return new Promise((res)=> setTimeout(()=> res(packages), 300))
}

export function fetchPackageById(id){
  return new Promise((res)=> setTimeout(()=> res(packages.find(p=>p.id===id)), 200))
}
