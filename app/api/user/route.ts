import {NextRequest,NextResponse} from "next/server"
import { db } from "@/db"
export async function POST(req:NextRequest){
try{
    const user=await req.json()

    await db.execute("insert into users (email,username,password) values(?,?,?)",
        [user.email,
     user.username,
        user.password
    ])
    return NextResponse.json({
        // msg:"users post method Triggered "

        msg:"user inserted successfully"
    },{status:200})
}catch(error){
    return NextResponse.json({
        msg:"error in creating user",
        error
    },{status:500})
}}
    
    

export async function GET(){
    try{
        const [users]=await db.execute(`select*from users`)
        return NextResponse.json({
            msg:"users fetched",
            users
        },{status:200})
    }catch(error){
        return NextResponse.json({
            msg:"error during fetching from users data from databse",
            error
        },{status:500})
    }
}

