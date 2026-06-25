import { NextRequest,NextResponse } from "next/server";
import { json } from "stream/consumers";
import {db} from "@/db"
import { expandNextJsTemplate } from "next/dist/build/swc/generated-native";
export async function POST(req:NextRequest){
    try{
        const products = await req.json()
        await db.execute("insert into products(title,price,description,category,image,rating)values(?,?,?,?,?,?)",[products.title,products.price,products.description,products.category,products.image,products.rating] )
    return NextResponse.json({
        msg:"data inserted in product successfully",
    },{status:200})
}catch(error){
    return NextResponse.json({
        msg:"data insert fail try again",
        error,
    },{status:500}  )
    }
}



export async function GET(req:NextRequest){

   try{
    const [products] = await db.execute(`select*from products`)
    return NextResponse.json({
        msg:"product data fetch",
        products
    },{status:200})
   }catch(error){
    return NextResponse.json({
        msg:"fetch data failed try again",
        error
    
    },{status:500})
   }

}


