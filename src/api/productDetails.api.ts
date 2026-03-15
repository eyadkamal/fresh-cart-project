export async function getAllDetails(id : string){
   let res = await fetch(`https://ecommerce.routemisr.com/api/v1/products/${id}`)

      let {data} = await res.json()
      // console.log(data)
      return data
}