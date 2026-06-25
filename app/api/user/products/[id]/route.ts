import { db } from "@/db";
import { NextRequest, NextResponse } from "next/server";


export async function GET(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const { id } =await params;

    const [rows]: any = await db.execute(
      "SELECT * FROM products WHERE idproduct = ?",
      [id]
    );

    return NextResponse.json(
        
        rows[0]
        
    );
  } catch (error) {
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}


export async function DELETE(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const { id } = await params;

    await db.execute(
      "DELETE FROM products WHERE idproduct = ?",
      [id]
    );

    return NextResponse.json({
        msg:"delete product successfully"
    },{status:200} )
  } catch (error) {
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}
