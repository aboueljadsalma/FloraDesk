 function filterBycategory(arr,categorie){
    
   if(categorie===""){
    return arr
   }
   return arr.filter(pl=>pl.category===categorie)
}
 function searchbyName(arr,recherchevalue){
   if(recherchevalue===""){
    return arr
   }
   return arr.filter(pl=>pl.name.trim().toLowerCase().includes(recherchevalue.trim().toLowerCase()))
}
 function sortPlants(arr, trivalue){
    const copy=[...arr]
    if(trivalue===""){
    return arr
   }
   if(trivalue==="nom-croissant"){
      return copy.sort((a,b)=>{
         if(a.name<b.name) return -1
         else return 1
      })
   }
   if(trivalue==="nom-decroissant"){
      return copy.sort((a,b)=>{
         if(a.name>b.name) return -1
         else return 1
      })
   }
   if(trivalue==="prix-croissant"){
    return copy.sort((a,b)=>a.price-b.price)
   }
   if(trivalue==="prix-decroissant"){
    return copy.sort((a,b)=>b.price-a.price)
   }
   if(trivalue==="quantite-croissant"){
    return copy.sort((a,b)=>a.quantity-b.quantity)
   }
   if(trivalue==="quantite-decroissant"){
    return copy.sort((a,b)=>b.quantity-a.quantity)
   }
}

export function combineFilters(arr,categorie,recherchevalue,trivalue){
     let copy=[...arr]
     copy = filterBycategory(copy,categorie)
     copy = searchbyName(copy,recherchevalue)
     copy = sortPlants(copy,trivalue)
     return copy
}