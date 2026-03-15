import { getMyToken } from '@/utilities/getMyToken'
import { decode } from 'next-auth/jwt'
import React from 'react'

export default async function Brands() {
 let res = await getMyToken()

  console.log(res)

   
  return (
    <div>
      Brands
    </div>
  )
}
